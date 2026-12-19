import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  /** Label on the left, content on the right (home page sections). */
  side?: boolean;
};

export default function Section({ id, title, children, side }: SectionProps) {
  if (side) {
    return (
      <section
        id={id}
        aria-labelledby={`${id}-title`}
        className="scroll-mt-6 grid gap-x-12 gap-y-6 border-t border-line py-16 sm:py-24 md:grid-cols-[12rem_minmax(0,1fr)]"
      >
        <h2 id={`${id}-title`} className="pt-1.5 text-base font-medium">
          {title}
        </h2>
        <div>{children}</div>
      </section>
    );
  }

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6">
      <h2
        id={`${id}-title`}
        className="mt-16 pb-3 text-lg italic text-muted sm:mt-24"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
