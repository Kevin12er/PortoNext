import type { ReactNode } from "react";

type SectionTitleProps = {
  id?: string;
  note?: ReactNode;
  children: ReactNode;
};

export default function SectionTitle({ id, note, children }: SectionTitleProps) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-line pt-6">
      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight text-foreground md:text-5xl"
      >
        {children}
      </h2>
      {note && <p className="max-w-sm text-muted">{note}</p>}
    </div>
  );
}
