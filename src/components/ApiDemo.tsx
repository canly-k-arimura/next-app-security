'use client'

import { useState } from 'react'

interface User {
  id: number
  name: string
  email: string
  role: string
}

export function ApiDemo() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchUsers = async (role?: string) => {
    setLoading(true)
    setError(null)

    try {
      const url = role ? `/api/users?role=${role}` : '/api/users'
      const response = await fetch(url)

      if (!response.ok) {
        throw new Error('ユーザーデータの取得に失敗しました')
      }

      const data = await response.json()
      setUsers(data.users)
    } catch (err) {
      setError(err instanceof Error ? err.message : '未知のエラーが発生しました')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <button
          onClick={() => fetchUsers()}
          disabled={loading}
          className="button"
          style={{ marginRight: '0.5rem' }}
        >
          全ユーザー取得
        </button>
        <button
          onClick={() => fetchUsers('admin')}
          disabled={loading}
          className="button"
          style={{ marginRight: '0.5rem' }}
        >
          管理者のみ取得
        </button>
        <button
          onClick={() => fetchUsers('user')}
          disabled={loading}
          className="button"
        >
          一般ユーザーのみ取得
        </button>
      </div>

      {loading && <p>読み込み中...</p>}

      {error && (
        <p style={{ color: 'red', marginBottom: '1rem' }}>
          エラー: {error}
        </p>
      )}

      {users.length > 0 && (
        <div>
          <h4 style={{ marginBottom: '0.5rem' }}>
            取得結果 ({users.length}件)
          </h4>
          {users.map(user => (
            <div
              key={user.id}
              style={{
                background: '#f0f0f0',
                padding: '0.5rem',
                marginBottom: '0.5rem',
                borderRadius: '4px'
              }}
            >
              <strong>{user.name}</strong> ({user.role}) - {user.email}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}