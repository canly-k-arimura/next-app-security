import Link from 'next/link'

export default function About() {
  return (
    <div>
      <header className="header">
        <nav className="nav">
          <Link href="/">ホーム</Link>
          <Link href="/about">概要</Link>
          <Link href="/contact">お問い合わせ</Link>
        </nav>
      </header>

      <main className="container">
        <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>概要</h1>

        <div className="card">
          <h2>このアプリケーションについて</h2>
          <p style={{ marginBottom: '1rem' }}>
            このアプリケーションは、Next.jsを使用したセキュリティスキャンのサンプルアプリです。
          </p>
          <p style={{ marginBottom: '1rem' }}>
            GitHub Actionsを使用して以下のセキュリティツールでスキャンを実行します：
          </p>
          <ul style={{ marginLeft: '2rem', marginBottom: '1rem' }}>
            <li>npm audit - 脆弱性のあるパッケージをチェック</li>
            <li>CodeQL - 静的コード解析によるセキュリティ問題の検出</li>
            <li>eslint-plugin-security - ESLintによるセキュリティ問題の検出</li>
            <li>Semgrep - セキュリティパターンマッチング</li>
          </ul>
        </div>

        <div className="card">
          <h2>技術スタック</h2>
          <ul style={{ marginLeft: '2rem' }}>
            <li>Next.js 14</li>
            <li>React 18</li>
            <li>TypeScript</li>
            <li>ESLint with Security Plugin</li>
          </ul>
        </div>
      </main>
    </div>
  )
}