import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
};

export default function Section({ id, title, children }: SectionProps) {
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
