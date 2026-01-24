import * as fs from "node:fs";
import * as path from "node:path";
import type { ImageInfo, DownloadResult, DownloadOptions } from "./types.js";

const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

async function downloadFile(url: string, filePath: string): Promise<void> {
  const response = await fetch(url, {
    headers: {
      "User-Agent": USER_AGENT,
    },
  });

  if (!response.ok) {
    throw new Error(`Download failed with status: ${response.status}`);
  }

  const buffer = await response.arrayBuffer();
  await fs.promises.writeFile(filePath, Buffer.from(buffer));
}

export async function downloadImages(
  images: ImageInfo[],
  options: DownloadOptions,
): Promise<DownloadResult[]> {
  // 出力ディレクトリを作成
  await fs.promises.mkdir(options.outputDir, { recursive: true });

  // セマフォパターンで並列数を制御
  const semaphore = {
    count: 0,
    max: options.concurrency,
    queue: [] as (() => void)[],
    acquire(): Promise<void> {
      return new Promise((resolve) => {
        if (this.count < this.max) {
          this.count++;
          resolve();
        } else {
          this.queue.push(resolve);
        }
      });
    },
    release(): void {
      this.count--;
      const next = this.queue.shift();
      if (next) {
        this.count++;
        next();
      }
    },
  };

  const downloadPromises = images.map(async (image) => {
    await semaphore.acquire();

    const filePath = path.join(options.outputDir, image.filename);
    let result: DownloadResult;

    try {
      await downloadFile(image.url, filePath);
      result = {
        imageInfo: image,
        filePath,
      };
    } catch (err) {
      result = {
        imageInfo: image,
        filePath,
        error: err instanceof Error ? err : new Error(String(err)),
      };
    } finally {
      semaphore.release();
    }

    return result;
  });

  const settledResults = await Promise.all(downloadPromises);
  return settledResults;
}
