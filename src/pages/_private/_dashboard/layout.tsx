import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/_dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  return <Outlet />;
}
