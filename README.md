# Next.js セキュリティサンプルアプリケーション

このプロジェクトは、Next.jsを使用したWebアプリケーションのセキュリティスキャンを実装するサンプルです。GitHub Actionsを使用して複数のセキュリティツールによる自動スキャンを実行します。

## 機能

- Next.js 14 を使用したモダンなWebアプリケーション
- TypeScript対応
- 複数ページ（ホーム、概要、お問い合わせ）
- サンプルAPIエンドポイント
- セキュリティスキャンの自動化

## セキュリティツール

このプロジェクトでは以下のセキュリティツールを使用してスキャンを実行します：

### 1. npm audit
- Node.jsパッケージの既知の脆弱性をチェック
- 依存関係のセキュリティ問題を検出

### 2. CodeQL
- GitHubの静的コード解析ツール
- セキュリティの脆弱性とコード品質の問題を検出

### 3. eslint-plugin-security
- ESLintのセキュリティプラグイン
- JavaScript/TypeScriptコードの潜在的なセキュリティ問題を検出

### 4. Semgrep
- 静的解析ツールでセキュリティパターンをマッチング
- OWASP Top 10の問題など幅広いセキュリティ問題を検出

### 5. OWASP Dependency Check
- 依存関係の既知の脆弱性をチェック
- CVE（Common Vulnerabilities and Exposures）データベースと照合

## 使用方法

### 1. 依存関係のインストール

\`\`\`bash
npm install
\`\`\`

### 2. 開発サーバーの起動

\`\`\`bash
npm run dev
\`\`\`

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてアプリケーションを確認できます。

### 3. ビルド

\`\`\`bash
npm run build
\`\`\`

### 4. セキュリティスキャンの実行

#### ESLintセキュリティチェック
\`\`\`bash
npm run lint:security
\`\`\`

#### 型チェック
\`\`\`bash
npm run type-check
\`\`\`

#### npm audit
\`\`\`bash
npm audit
\`\`\`

## GitHub Actionsワークフロー

\`.github/workflows/security-scan.yml\`ファイルに定義されたワークフローは、以下の条件で自動実行されます：

- メインブランチ（main、develop）へのプッシュ時
- メインブランチへのプルリクエスト時
- 毎週月曜日の午前2時（定期実行）

## プロジェクト構造

\`\`\`
next-app-security/
├── .github/
│   └── workflows/
│       └── security-scan.yml      # GitHub Actionsワークフロー
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx          # 概要ページ
│   │   ├── api/
│   │   │   └── users/
│   │   │       └── route.ts      # ユーザーAPI
│   │   ├── contact/
│   │   │   └── page.tsx          # お問い合わせページ
│   │   ├── globals.css           # グローバルスタイル
│   │   ├── layout.tsx            # ルートレイアウト
│   │   └── page.tsx              # ホームページ
│   └── components/
│       ├── ApiDemo.tsx           # API デモコンポーネント
│       └── UserCard.tsx          # ユーザーカードコンポーネント
├── .eslintrc.json                # ESLint設定（セキュリティプラグイン含む）
├── next.config.js                # Next.js設定
├── package.json                  # 依存関係とスクリプト
├── tsconfig.json                 # TypeScript設定
└── README.md                     # このファイル
\`\`\`

## セキュリティ設定

### ESLint設定
セキュリティ関連のルールが有効になっています：
- \`security/detect-object-injection\`
- \`security/detect-non-literal-regexp\`
- \`security/detect-unsafe-regex\`
- その他多数のセキュリティルール

### TypeScript
厳密型チェックが有効になっており、型安全性を向上させます。

## 注意事項

- このプロジェクトはサンプル用途であり、本番環境での使用前には追加のセキュリティ対策が必要です
- セキュリティスキャンの結果は定期的に確認し、検出された問題に対処してください
- 依存関係は定期的に更新し、セキュリティパッチを適用してください