"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

type User = {
  id: number
  name: string
  email: string
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchUsers() {
      const res = await fetch("https://jsonplaceholder.typicode.com/users")
      const data = await res.json()
      setUsers(data)
      setLoading(false)
    }

    fetchUsers()
  }, [])

  if (loading) {
    return <p>Loading users...</p>
  }

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Users</h1>

      {users.map(user => (
        <div
          key={user.id}
          className="border rounded p-4 flex justify-between"
        >
          <div>
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
          <Button>View</Button>
        </div>
      ))}
    </div>
  )
}
