interface User {
  id: number
  name: string
  email: string
}

interface UserCardProps {
  user: User
}

export function UserCard({ user }: UserCardProps) {
  return (
    <div style={{
      border: '1px solid #e0e0e0',
      borderRadius: '4px',
      padding: '1rem',
      marginBottom: '0.5rem',
      background: '#f9f9f9'
    }}>
      <h3 style={{ marginBottom: '0.5rem', color: '#333' }}>
        {user.name}
      </h3>
      <p style={{ color: '#666', fontSize: '0.9rem' }}>
        ID: {user.id} | Email: {user.email}
      </p>
    </div>
  )
}