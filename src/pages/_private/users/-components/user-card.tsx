import { Crown, Edit, Trash, User } from "lucide-react";
import type { UserType } from "../-types";

export const UserCard = ({ user }: { user: UserType }) => {
  return (
    <div className="flex flex-col space-y-6 p-5 ring-2 ring-gray-200 rounded-[10px]">
      <div className="flex items-center justify-between">
        <div className="flex space-x-2 items-center">
          <div className="rounded-full flex size-6 items-center justify-center bg-gray-900">
            <span className="font-medium text-gray-50 text-xs">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()}
            </span>
          </div>
          <div className="flex flex-col space-y-0.5">
            <h3 className="text-xs text-gray-600">{user.name}</h3>
            <span className="text-gray-600 text-xs">{user.email}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button className="bg-gray-100 p-2 flex items-center rounded-lg shadow/5 justify-center outline-none cursor-pointer">
            <Trash className="size-4 text-neutral-600" />
          </button>
          <button className="bg-gray-100 p-2 flex items-center rounded-lg shadow/5 justify-center outline-none cursor-pointer">
            <Edit className="size-4 text-neutral-600" />
          </button>
        </div>
      </div>

      <footer className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex items-center ring-1 ring-gray-200 rounded-lg py-1 px-2 mr-2">
            {user.role === "admin" ? (
              <Crown className="mr-2 size-3.5 text-indigo-500" />
            ) : (
              <User className="mr-2 size-3.5 text-purple-500" />
            )}
            <span className="text-gray-900 text-xs font-medium">
              {user.role === "admin" ? "Admin" : "Membro"}
            </span>
          </div>

          {user.me && (
            <div className="flex items-center ring-1 ring-gray-200 rounded-lg py-1 px-2">
              <span className="text-xs font-medium text-gray-900">Você</span>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
};
