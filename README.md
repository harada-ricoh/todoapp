# ToDo アプリ

シンプルなタスク管理アプリ（Next.js + Tailwind CSS）

## 機能

- ✅ タスクの追加（Enterキーまたは「追加」ボタン）
- ✅ 完了チェック（チェックボタンをクリック）
- ✅ タスクの削除（ゴミ箱アイコン）
- ✅ フィルター表示（すべて / 未完了 / 完了済み）
- ✅ 完了済みをまとめて削除
- ✅ ローカルストレージに自動保存

## ローカルで起動

```bash
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開く

## Vercelにデプロイ

### 方法1: GitHub経由（推奨）

1. このフォルダをGitHubリポジトリにプッシュ
2. [vercel.com](https://vercel.com) にログイン
3. 「New Project」→ リポジトリを選択 → 「Deploy」

### 方法2: Vercel CLI

```bash
npm install -g vercel
vercel
```

## 技術スタック

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- TypeScript
