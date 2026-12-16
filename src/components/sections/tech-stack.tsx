import InfoRow from "@/components/ui/info-row";
import Section from "@/components/ui/section";

const techGroups = [
  {
    group: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  { group: "Backend", items: ["Node.js", "Nest.js"] },
  { group: "Data", items: ["PostgreSQL", "Prisma ORM"] },
  { group: "Testing", items: ["Jest", "Postman"] },
];

export default function Techstack() {
  return (
    <Section id="stack" title="Stack">
      <dl className="border-b border-line">
        {techGroups.map((group) => (
          <InfoRow key={group.group} label={group.group}>
            {group.items.join(", ")}
          </InfoRow>
        ))}
      </dl>
    </Section>
  );
}
