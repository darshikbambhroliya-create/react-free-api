import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/profile')({
  validateSearch: (search) => ({
    name: String(search.name ?? ''),
    age: Number(search.age ?? 18),
  }),
  component: profile,
})

function profile() {
  const { name, age } = Route.useSearch()

  return (
    <>
      <div>Hello from Profile</div>
      <h1>{name}</h1>
      <h2>{age}</h2>
    </>
  )
}

export default profile
