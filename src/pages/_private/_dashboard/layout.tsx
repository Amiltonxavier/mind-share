import { createFileRoute, Outlet } from "@tanstack/react-router";
import { NavHeader } from "../../../components/header/header";

export const Route = createFileRoute("/_private/_dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="px-6  w-full flex flex-col h-screen">
      <NavHeader />

      <main className="bg-white h-full w-full shadow-2xl rounded-t-lg">
        <Outlet />
      </main>
    </div>
  );
}
