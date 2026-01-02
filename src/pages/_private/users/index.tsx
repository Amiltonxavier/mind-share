import { createFileRoute } from "@tanstack/react-router";
import { Crown, Plus, User } from "lucide-react";
import React from "react";
import { UserCard } from "./-components/user-card";
export const Route = createFileRoute("/_private/users/")({
  component: RouteComponent,
});

const ArrayUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "admin",
    me: true,
  },
  {
    id: 2,
    name: "Jane Doe",
    email: "jane.doe@example.com",
    role: "user",
    me: false,
  },
  {
    id: 3,
    name: "Carlos Silva",
    email: "carlos.silva@example.com",
    role: "moderator",
    me: false,
  },
  {
    id: 4,
    name: "Ana Pereira",
    email: "ana.pereira@example.com",
    role: "user",
    me: false,
  },
  {
    id: 5,
    name: "Miguel Santos",
    email: "miguel.santos@example.com",
    role: "user",
    me: false,
  },
  {
    id: 6,
    name: "Beatriz Costa",
    email: "beatriz.costa@example.com",
    role: "manager",
    me: false,
  },
  {
    id: 7,
    name: "Lucas Almeida",
    email: "lucas.almeida@example.com",
    role: "admin",
    me: false,
  },
  {
    id: 8,
    name: "Patrícia Rocha",
    email: "patricia.rocha@example.com",
    role: "user",
    me: false,
  },
  {
    id: 9,
    name: "Rui Fernandes",
    email: "rui.fernandes@example.com",
    role: "auditor",
    me: false,
  },
  {
    id: 10,
    name: "Sofia Mendes",
    email: "sofia.mendes@example.com",
    role: "user",
    me: false,
  },
];

function RouteComponent() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="p-12 h-full space-y-8 overflow-auto">
      <div className="flex justify-between items-center space-y-3">
        <div className="flex flex-col space-y-3">
          <h2 className="text-purple-600 text-2xl font-semibold">Usuários</h2>
          <div className="flex items-center justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="rounded-lg p-2 shadow bg-blue-200 flex items-center text-gray-900 text-xs font-medium">
                <Crown className="mr-2 size-4" />
                <span>2 admins</span>
              </div>
              <div className="rounded-lg p-2 shadow bg-purple-200 flex items-center text-gray-900 text-xs font-medium">
                <User className="mr-2 size-4" />
                <span>3 membros</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="outline-none flex items-center  cursor-pointer text-white text-sm font-medium bg-indigo-700 rounded-lg px-4 py-2 hover:bg-indigo-700/85 transition-all duration-100"
          >
            <Plus className="size-4 mr-2" />
            Nova usuários
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 items-center">
        {ArrayUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
