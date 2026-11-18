import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({
  component: contact,
})
function contact() {
  return (
    <div>
      <div>Hello World from contact</div>
    </div>
  )
}

export default contact
