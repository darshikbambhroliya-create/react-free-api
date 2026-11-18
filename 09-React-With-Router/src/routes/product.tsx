import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/product')({
  component: Product,
})

function Product() {
  const navigate = Route.useNavigate()
  const [userId, setUserId] = useState('')

  function goToDashboard() {
    navigate({
      to: '/dashboard',
      search: {
        userId,
      },
    })
  }

  return (
    <>
      <input
        type="text"
        placeholder="Enter the user Id"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
      />

      <button onClick={goToDashboard}>Go to Dashboard</button>
    </>
  )
}
