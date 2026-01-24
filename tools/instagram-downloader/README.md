# Instagram Image Downloader

Instagramの投稿URLから画像を並列でダウンロードするCLIツール。

## 機能

- 公開投稿の画像をダウンロード
- カルーセル投稿（複数画像）に対応
- Puppeteerによるブラウザ自動化で全画像を高解像度で取得
- 並列ダウンロード対応

## インストール

```bash
cd tools/instagram-downloader
npm install
```

## 使用方法

```bash
# 基本的な使い方（デフォルト出力先: ../../public/images/）
npx tsx src/index.ts https://www.instagram.com/p/DPQGvYhkalz/

# 出力先を指定
npx tsx src/index.ts -o ./output https://www.instagram.com/p/DPQGvYhkalz/

# 並列数を指定（デフォルト: 3）
npx tsx src/index.ts -c 5 https://www.instagram.com/p/DPQGvYhkalz/

# オプションを組み合わせ
npx tsx src/index.ts -o ./output -c 5 https://www.instagram.com/p/DPQGvYhkalz/
```

## オプション

| オプション | デフォルト | 説明 |
|-----------|-----------|------|
| `-o, --output` | `../../public/images/` | 出力ディレクトリ |
| `-c, --concurrency` | `3` | 並列ダウンロード数 |

## 出力ファイル

ダウンロードされた画像は以下の形式で保存されます：

```
{shortcode}_{index}.jpg
```

例: `DPQGvYhkalz_1.jpg`, `DPQGvYhkalz_2.jpg`

## 制限事項

- 公開投稿のみ対応（非公開アカウントの投稿は取得不可）
- 動画のダウンロードには非対応
- 過度なリクエストはIPブロックの原因となる可能性あり

## テスト

```bash
npm test
```
