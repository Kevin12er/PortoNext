import type { ReactNode } from "react";

type ButtonProps = {
  type?: "button" | "submit";
  children: ReactNode;
};

export default function Button({ type = "button", children }: ButtonProps) {
  return (
    <button
      type={type}
      className="inline-flex min-h-11 cursor-pointer items-center border border-foreground bg-foreground px-6 text-[1.0625rem] font-medium text-background transition-colors hover:bg-background hover:text-foreground"
    >
      {children}
    </button>
  );
}
