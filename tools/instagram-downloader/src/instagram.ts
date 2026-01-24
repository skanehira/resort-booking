import puppeteer, { Browser, Page } from "puppeteer";
import type { ImageInfo } from "./types.js";

const SELECTORS = {
  // カルーセル操作用（多言語対応、複数パターン）
  nextButtons: [
    'button[aria-label="Next"]',
    'button[aria-label="次へ"]',
    'div[role="button"][aria-label="Next"]',
    'div[role="button"][aria-label="次へ"]',
    // 右矢印アイコンを持つボタン
    'button svg[aria-label="Right chevron icon"]',
    'div._aaqg button._afxw',
  ],
  // 画像セレクタ（複数パターン対応）
  postImages: [
    'article img[src*="cdninstagram"]',
    'article img[src*="scontent"]',
    'div[role="button"] img[src*="cdninstagram"]',
    'div[role="button"] img[src*="scontent"]',
    'img[src*="cdninstagram.com"]',
    'img[src*="scontent"]',
  ],
  // ログインポップアップを閉じるボタン
  closeLoginPopup: 'button:has(svg[aria-label="Close"]), div[role="dialog"] button',
};

export function extractShortcode(url: string): string {
  const patterns = [
    /instagram\.com\/p\/([A-Za-z0-9_-]+)/,
    /instagram\.com\/reel\/([A-Za-z0-9_-]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return match[1];
    }
  }

  throw new Error(`Invalid Instagram URL: ${url}`);
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getCarouselImageSrc(page: Page): Promise<string | null> {
  // 投稿のメインコンテナ内の現在表示されている画像を取得
  const imageUrl = await page.evaluate(() => {
    const container = document.querySelector("article") || document;
    const imgs = container.querySelectorAll("img");
    const candidates: { src: string; displayWidth: number; naturalWidth: number; visible: boolean; rect: DOMRect }[] = [];

    for (const img of imgs) {
      const src = img.getAttribute("src");
      if (src && (src.includes("cdninstagram") || src.includes("scontent"))) {
        const naturalWidth = img.naturalWidth || 0;
        const displayWidth = img.width || 0;
        const rect = img.getBoundingClientRect();
        const style = window.getComputedStyle(img);

        // 可視性チェック: 画面内にあり、表示されている
        const isVisible =
          rect.width > 0 &&
          rect.height > 0 &&
          style.visibility !== "hidden" &&
          style.opacity !== "0" &&
          rect.left >= -10 && // 画面の左端より左に隠れていない
          rect.left < window.innerWidth; // 画面内にある

        // 高解像度画像（1080px以上）かつ表示サイズが大きい画像を候補に
        if (naturalWidth >= 1080 && displayWidth > 400 && isVisible) {
          candidates.push({ src, displayWidth, naturalWidth, visible: isVisible, rect });
        }
      }
    }

    // 画面の中央に近い画像を優先（カルーセルでアクティブな画像）
    if (candidates.length > 0) {
      const centerX = window.innerWidth / 2;
      candidates.sort((a, b) => {
        const aCenterX = a.rect.left + a.rect.width / 2;
        const bCenterX = b.rect.left + b.rect.width / 2;
        return Math.abs(aCenterX - centerX) - Math.abs(bCenterX - centerX);
      });
      return candidates[0].src;
    }

    return null;
  });

  return imageUrl;
}

async function tryClosePopup(page: Page): Promise<void> {
  try {
    const closeButton = await page.$(SELECTORS.closeLoginPopup);
    if (closeButton) {
      await closeButton.click();
      await sleep(500);
    }
  } catch {
    // ポップアップがない場合は無視
  }
}

export async function fetchPostImages(url: string): Promise<ImageInfo[]> {
  const shortcode = extractShortcode(url);
  const postUrl = `https://www.instagram.com/p/${shortcode}/`;

  let browser: Browser | null = null;

  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();

    // User-Agentを設定
    await page.setUserAgent(
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    );

    // ビューポート設定
    await page.setViewport({ width: 1280, height: 800 });

    console.log(`Accessing: ${postUrl}`);
    await page.goto(postUrl, { waitUntil: "networkidle0", timeout: 30000 });

    // ログインポップアップが表示された場合は閉じる
    await tryClosePopup(page);

    // デバッグ: スクリーンショットを保存
    if (process.env.DEBUG) {
      await page.screenshot({ path: "debug-screenshot.png", fullPage: true });
      console.log("Debug screenshot saved to debug-screenshot.png");
    }

    // 画像が読み込まれるまで待機（複数のセレクタを試す）
    let foundImage = false;
    for (const selector of SELECTORS.postImages) {
      try {
        await page.waitForSelector(selector, { timeout: 5000 });
        foundImage = true;
        break;
      } catch {
        // このセレクタでは見つからなかった、次を試す
      }
    }

    if (!foundImage) {
      throw new Error("No images found on the page");
    }

    const imageUrls = new Set<string>();

    // デバッグ: ページ内の画像情報を出力
    if (process.env.DEBUG) {
      const debugInfo = await page.evaluate(() => {
        const article = document.querySelector("article");
        const imgs = article ? article.querySelectorAll("img") : document.querySelectorAll("img");
        return Array.from(imgs).map((img) => ({
          src: img.getAttribute("src")?.substring(0, 100),
          width: img.naturalWidth,
          height: img.naturalHeight,
          displayWidth: img.width,
          displayHeight: img.height,
        }));
      });
      console.log("Debug image info:", JSON.stringify(debugInfo, null, 2));
    }

    // 最初の画像を取得
    const firstImage = await getCarouselImageSrc(page);
    if (firstImage) {
      imageUrls.add(firstImage);
    }

    // カルーセルのNextボタンをクリックして残りの画像を取得
    const maxAttempts = 20;
    let attempts = 0;
    let consecutiveFailures = 0;

    while (attempts < maxAttempts && consecutiveFailures < 3) {
      attempts++;

      // Nextボタンを探す（複数のセレクタと方法を試す）
      let nextButton = null;

      // 方法1: 標準のセレクタ
      for (const selector of SELECTORS.nextButtons) {
        nextButton = await page.$(selector);
        if (nextButton) {
          if (process.env.DEBUG) console.log(`Found next button with selector: ${selector}`);
          break;
        }
      }

      // 方法2: aria-labelを含むボタンを探す
      if (!nextButton) {
        nextButton = await page.$('button[aria-label*="Next"], button[aria-label*="次"]');
        if (nextButton && process.env.DEBUG) console.log("Found next button with aria-label");
      }

      // 方法3: 右向き矢印のSVGを含むボタン
      if (!nextButton) {
        nextButton = await page.$('article button:has(svg[aria-label*="Right"])');
        if (nextButton && process.env.DEBUG) console.log("Found next button with Right SVG");
      }

      if (!nextButton) {
        if (process.env.DEBUG) console.log("No next button found, stopping");
        break;
      }

      // 次へボタンをクリック（JavaScript経由）
      await page.evaluate((btn) => {
        (btn as HTMLElement).click();
      }, nextButton);
      await sleep(2000); // アニメーション完了を待つ（長めに）

      // 現在表示されている画像を取得
      const currentImage = await getCarouselImageSrc(page);
      if (process.env.DEBUG) {
        console.log(`After click ${attempts}: currentImage = ${currentImage?.substring(0, 80)}...`);
      }

      if (currentImage) {
        const prevSize = imageUrls.size;
        imageUrls.add(currentImage);

        if (imageUrls.size === prevSize) {
          // 同じ画像 = 一周した可能性
          consecutiveFailures++;
          if (process.env.DEBUG) console.log(`Same image, consecutiveFailures = ${consecutiveFailures}`);
        } else {
          consecutiveFailures = 0;
          if (process.env.DEBUG) console.log(`New image added, total = ${imageUrls.size}`);
        }
      } else {
        consecutiveFailures++;
        if (process.env.DEBUG) console.log(`No image found, consecutiveFailures = ${consecutiveFailures}`);
      }
    }

    // ImageInfo配列に変換
    const images: ImageInfo[] = Array.from(imageUrls).map((imageUrl, index) => ({
      url: imageUrl,
      filename: `${shortcode}_${index + 1}.jpg`,
      index: index + 1,
    }));

    return images;
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
