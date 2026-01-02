import { NavHeader } from "@/components/header/header";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/_private")({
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
