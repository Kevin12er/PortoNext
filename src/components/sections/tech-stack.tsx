import Section from "@/components/ui/section";
import SectionTitle from "@/components/ui/section-title";
import {
  siHtml5,
  siCss,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siNestjs,
  siPrisma,
  siPostman,
  siTailwindcss,
  siNodedotjs,
  siPostgresql,
  siJest,
} from "simple-icons/icons";

// Ikon dibuat satu warna (currentColor) supaya tidak ada warna merek yang bentrok di tema gelap.
const techGroups = [
  {
    group: "Frontend",
    items: [
      { name: "HTML", icon: siHtml5 },
      { name: "CSS", icon: siCss },
      { name: "JavaScript", icon: siJavascript },
      { name: "TypeScript", icon: siTypescript },
      { name: "React", icon: siReact },
      { name: "Next.js", icon: siNextdotjs },
      { name: "Tailwind CSS", icon: siTailwindcss },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Nest.js", icon: siNestjs },
    ],
  },
  {
    group: "Data",
    items: [
      { name: "PostgreSQL", icon: siPostgresql },
      { name: "Prisma ORM", icon: siPrisma },
    ],
  },
  {
    group: "Testing",
    items: [
      { name: "Jest", icon: siJest },
      { name: "Postman", icon: siPostman },
    ],
  },
];

export default function Techstack() {
  return (
    <Section id="stack" labelledBy="stack-title" className="pt-16 md:pt-24">
      <SectionTitle id="stack-title" note="What I’ve actually shipped with.">
        Stack
      </SectionTitle>

      <dl className="mt-6 border-b border-line">
        {techGroups.map((group) => (
          <div
            key={group.group}
            className="grid gap-2 border-t border-line py-5 md:grid-cols-[1fr_4fr] md:gap-8"
          >
            <dt className="font-medium text-foreground">{group.group}</dt>
            <dd className="m-0 flex flex-wrap gap-x-6 gap-y-2 text-muted">
              {group.items.map((tech) => (
                <span key={tech.name} className="inline-flex items-center gap-2">
                  <svg
                    role="img"
                    viewBox="0 0 24 24"
                    className="size-4 shrink-0"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={tech.icon.path} />
                  </svg>
                  {tech.name}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
