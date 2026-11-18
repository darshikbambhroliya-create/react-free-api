import { createFileRoute } from '@tanstack/react-router'
import useUserStore from '#/store/useUserStore'
import { useState } from 'react'

export const Route = createFileRoute('/dashboard')({
  validateSearch: (search) => ({
    userId: search.userId ? String(search.userId) : '',
  }),
  component: Dashboard,
})

function Dashboard() {
  const userName = useUserStore((state) => state.userName)

  const setUserName = useUserStore((state) => state.setUserName)
  const { userId } = Route.useSearch()
  const [name, setName] = useState('')

  return (
    <>
      <h1>Hello from Dashboard</h1>

      <input
        type="text"
        placeholder="Enter your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>{userId}</p>
      <button
        onClick={() => {
          ;(setUserName(name), setName(''))
        }}
      >
        Update Name
      </button>

      <h2>{userName}</h2>
    </>
  )
}
export default Dashboard
