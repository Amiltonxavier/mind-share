import { Lightbulb, LogOut, User } from "lucide-react";
import { CustomerLink } from "../customer-link";

export const NavHeader = () => {
  return (
    <header className="w-full flex justify-between items-center py-6">
      <div>
        <img src={"/logo.svg"} className="size-12" />
      </div>
      <nav className="flex space-x-4">
        <CustomerLink to="/" icon={Lightbulb}>
          Ideias
        </CustomerLink>

        <CustomerLink to="/users" icon={User}>
          Usuários
        </CustomerLink>
      </nav>
      <div>
        <div className="flex space-y-1">
          <div className="rounded-full  flex size-8 item-ceenter  justify-center p-1.5 bg-gray-900">
            <span className="font-medium text-gray-50 text-sm ">JS</span>
          </div>
          <div className="ml-2 flex flex-col space-y-0.5">
            <p className="text-sm font-medium text-gray-700">John Doe</p>
            <span className="text-gray-600 text-xs">joao.silva@mail.com</span>
          </div>
          <button type="button" className="ml-4">
            <LogOut className="size-4 text-neutral-600" />
          </button>
        </div>
      </div>
    </header>
  );
};
