import { Link } from "@tanstack/react-router";
import type { ReactNode, ElementType } from "react";

interface Props {
  to: string;
  className?: string;
  children?: ReactNode;
  icon?: ElementType;
}

export function CustomerLink({
  to,
  children,
  icon: Icon,
  className = "",
}: Props) {
  return (
    <Link
      to={to}
      className={`text-gray-700 px-2 py-1.5 rounded-lg flex items-center gap-2 font-medium text-sm ${className}`}
      activeOptions={{ exact: true }}
      activeProps={{ className: "bg-indigo-700 text-white" }}
    >
      {Icon && <Icon className="w-4 h-4" />}
      {children}
    </Link>
  );
}
