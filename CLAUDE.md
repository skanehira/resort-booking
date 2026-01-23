# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # 開発サーバー起動 (http://localhost:5173/resort-booking/)
npm run build        # 本番ビルド (tsc + vite build)
npm run test         # テスト実行
npm run test:watch   # テストウォッチモード
npm run lint         # oxlint実行
npm run fmt          # oxfmt実行
npm run check        # fmt + lint + tsc 一括実行
```

単一テストファイル実行:
```bash
npx vitest run src/App.test.tsx
```

## Architecture

### 技術スタック
- **フレームワーク**: React 19 + TypeScript + Vite
- **スタイリング**: Tailwind CSS 4
- **ルーティング**: react-router-dom (HashRouter)
- **国際化**: i18next（日本語/英語）
- **テスト**: Vitest + React Testing Library + jsdom
- **リンター/フォーマッター**: oxlint + oxfmt

### ディレクトリ構造
```
src/
├── i18n/
│   ├── index.ts              # i18n設定
│   └── locales/{ja,en}/      # 翻訳ファイル
├── types/
│   └── index.ts              # 共通型定義
├── test/
│   └── setup.ts              # Vitestセットアップ
├── main.tsx                  # エントリポイント（HashRouter設定）
├── App.tsx                   # ルートコンポーネント
└── index.css                 # Tailwind CSSインポート
```

### デプロイ
GitHub Pages用に `base: "/resort-booking/"` が設定されている。HashRouterを使用しているため、GitHub Pagesでも正常にルーティングが動作する。

### 国際化
- デフォルト言語: 日本語 (`ja`)
- 翻訳キー: `src/i18n/locales/{lang}/common.json`
- 使用方法: `useTranslation()` フックで `t("app.title")` のように参照
