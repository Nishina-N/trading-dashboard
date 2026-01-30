# Trading Dashboard

S&P 500株価チャート可視化ダッシュボード（RS/RRSインジケーター表示）

## 技術スタック

- **フロントエンド**: Next.js 14 (App Router), TypeScript
- **チャートライブラリ**: lightweight-charts 5.x
- **デプロイ**: Cloudflare Pages
- **データソース**: Cloudflare R2 (静的データ)

## ローカル開発
```bash
npm install
npm run dev
```

開発環境では `public/data/` のモックデータを使用します。

## デプロイ

Cloudflare Pages にデプロイ:
- R2バインディング: `STOCK_DATA` → `stock-data` バケット

## データ更新

データは別のPrivateリポジトリ（stock-data-pipeline）で計算・更新されます。