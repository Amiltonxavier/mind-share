import type { ComponentProps } from "react";
import { cn } from "../../libs/ultis";

type Props = ComponentProps<"label">;

export const Label = ({ className, ...rest }: Props) => {
  return (
    <label
      className={cn("text-gray-900 text-sm font-medium", className)}
      {...rest}
    />
  );
};
