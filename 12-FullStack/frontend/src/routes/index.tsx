import { createFileRoute } from "@tanstack/react-router";

function index() {
  return (
    <>
      <h1>Hello World</h1>
    </>
  );
}
export default index;

export const Route = createFileRoute("/")({
  component: index,
});
