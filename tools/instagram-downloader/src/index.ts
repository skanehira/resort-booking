#!/usr/bin/env node

import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { program } from "commander";
import { fetchPostImages, extractShortcode } from "./instagram.js";
import { downloadImages } from "./downloader.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

program
  .name("instagram-downloader")
  .description("Download images from Instagram posts")
  .argument("<url>", "Instagram post URL")
  .option("-o, --output <dir>", "Output directory")
  .option("-c, --concurrency <number>", "Number of concurrent downloads", "3")
  .action(async (url: string, options: { output?: string; concurrency: string }) => {
    try {
      // デフォルト出力ディレクトリを設定
      const outputDir = options.output || path.resolve(__dirname, "../../../public/images/");
      const concurrency = parseInt(options.concurrency, 10) || 3;

      // Shortcodeを抽出
      const shortcode = extractShortcode(url);
      console.log(`Shortcode: ${shortcode}`);

      // 画像URLを取得
      console.log("Fetching post data...");
      const images = await fetchPostImages(url);
      console.log(`Found ${images.length} image(s)`);

      if (images.length === 0) {
        console.error("No images found");
        process.exit(1);
      }

      // 画像をダウンロード
      console.log(`Downloading to: ${outputDir}`);
      const results = await downloadImages(images, { outputDir, concurrency });

      // 結果を表示
      let successCount = 0;
      for (const result of results) {
        if (result.error) {
          console.error(`Failed to download ${result.imageInfo.filename}: ${result.error.message}`);
        } else {
          console.log(`Downloaded: ${result.filePath}`);
          successCount++;
        }
      }

      console.log(`\nCompleted: ${successCount}/${images.length} images downloaded`);

      if (successCount < images.length) {
        process.exit(1);
      }
    } catch (err) {
      console.error(`Error: ${err instanceof Error ? err.message : err}`);
      process.exit(1);
    }
  });

program.parse();
