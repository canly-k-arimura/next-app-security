import { NextRequest, NextResponse } from 'next/server'

const users = [
  { id: 1, name: '田中 太郎', email: 'tanaka@example.com', role: 'admin' },
  { id: 2, name: '佐藤 花子', email: 'sato@example.com', role: 'user' },
  { id: 3, name: '山田 次郎', email: 'yamada@example.com', role: 'user' },
]

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const role = searchParams.get('role')

  let filteredUsers = users
  if (role) {
    filteredUsers = users.filter(user => user.role === role)
  }

  return NextResponse.json({
    users: filteredUsers,
    total: filteredUsers.length
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      )
    }

    const newUser = {
      id: Math.max(...users.map(u => u.id)) + 1,
      name: body.name,
      email: body.email,
      role: body.role || 'user'
    }

    users.push(newUser)

    return NextResponse.json(newUser, { status: 201 })
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid JSON' },
      { status: 400 }
    )
  }
}