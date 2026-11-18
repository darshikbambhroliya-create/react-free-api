import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

const RootLayout = () => (
  <>
    <div className="p-2 flex gap-2">
      <Link to="/" className="[&.active]:font-bold">
        Home
      </Link>
      <Link to="/register" className="[&.active]:font-bold">
        Register
      </Link>{" "}
      <Link to="/Login" className="[&.active]:font-bold">
        Login
      </Link>{" "}
      <Link to="/profile" className="[&.active]:font-bold">
        Me
      </Link>
    </div>
    <hr />
    <Outlet />
    <TanStackRouterDevtools />
  </>
);

export const Route = createRootRoute({ component: RootLayout });
