import type { ReactNode } from "react";

type ButtonProps = {
  type?: "button" | "submit";
  disabled?: boolean;
  children: ReactNode;
};

export default function Button({
  type = "button",
  disabled,
  children,
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className="inline-flex min-h-11 cursor-pointer items-center rounded-[2px] border border-foreground bg-foreground px-6 text-[1.0625rem] text-background transition-colors hover:border-accent hover:bg-accent disabled:cursor-wait disabled:opacity-60"
    >
      {children}
    </button>
  );
}
