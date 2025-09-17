import Link from 'next/link'
import { UserCard } from '@/components/UserCard'
import { ApiDemo } from '@/components/ApiDemo'

export default function Home() {
  const users = [
    { id: 1, name: '田中 太郎', email: 'tanaka@example.com' },
    { id: 2, name: '佐藤 花子', email: 'sato@example.com' },
    { id: 3, name: '山田 次郎', email: 'yamada@example.com' },
  ]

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
        <h1 style={{ marginBottom: '2rem', fontSize: '2rem' }}>
          Next.js セキュリティサンプルアプリ
        </h1>

        <div className="card">
          <h2>ユーザー一覧</h2>
          <p style={{ marginBottom: '1rem' }}>
            サンプルユーザーデータを表示しています。
          </p>
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>

        <div className="card">
          <h2>API デモ</h2>
          <p style={{ marginBottom: '1rem' }}>
            サンプルAPIエンドポイントのテストができます。
          </p>
          <ApiDemo />
        </div>
      </main>
    </div>
  )
}