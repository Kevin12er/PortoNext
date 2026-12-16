import type { ReactNode } from "react";

type DisclosureProps = {
  title: string;
  status?: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
};

export default function Disclosure({
  title,
  status,
  defaultOpen = false,
  children,
}: DisclosureProps) {
  return (
    <details open={defaultOpen} className="disclosure border-t border-line">
      <summary className="flex min-h-11 cursor-pointer items-baseline justify-between gap-4 py-[1.1rem]">
        <span className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="text-2xl font-medium leading-tight tracking-tight sm:text-[2rem]">
            {title}
          </span>
          {status}
        </span>
      </summary>
      <div className="grid gap-4 pb-7 text-[1.0625rem]">{children}</div>
    </details>
  );
}
