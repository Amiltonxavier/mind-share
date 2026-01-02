import { Outlet } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="min-h-screen h-screen w-full flex flex-col">
      <div className="mx-auto my-auto w-full max-w-[380px]">
        <Outlet />
      </div>
    </div>
  );
}
