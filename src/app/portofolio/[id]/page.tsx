import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudy, caseStudies } from "@/data/case-studies";
import InfoRow from "@/components/ui/info-row";
import Section from "@/components/ui/section";
import TextLink from "@/components/ui/text-link";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ id: cs.id }));
}

type PointListProps = {
  points: string[];
};

function PointList({ points }: PointListProps) {
  return (
    <ul className="list-disc space-y-2 pl-5 text-[1.0625rem] text-muted marker:text-muted">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cs = getCaseStudy(id);

  if (!cs) {
    notFound();
  }

  return (
    <main className="max-w-3xl">
      <p className="mt-10 sm:mt-16">
        <Link
          href="/#projects"
          className="inline-flex min-h-11 items-center text-muted underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          Back to Projects
        </Link>
      </p>

      <h1 className="mt-4 text-[length:clamp(2.25rem,7vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em]">
        {cs.title}
      </h1>
      <p className="mt-5 text-muted">{cs.excerpt}</p>

      <Section id="overview" title="Project Overview">
        <p className="text-[1.0625rem]">{cs.overview}</p>
      </Section>

      <Section id="problem" title={cs.problem.title}>
        <PointList points={cs.problem.points} />
      </Section>

      <Section id="solution" title={cs.solution.title}>
        <PointList points={cs.solution.points} />
      </Section>

      {cs.capabilities && (
        <Section id="capabilities" title={cs.capabilities.title}>
          <PointList points={cs.capabilities.points} />
        </Section>
      )}

      <Section id="tech" title="Technical Stack">
        <dl className="border-b border-line">
          {Object.entries(cs.techStack).map(([category, items]) => (
            <InfoRow
              key={category}
              label={category.charAt(0).toUpperCase() + category.slice(1)}
            >
              {items.join(", ")}
            </InfoRow>
          ))}
        </dl>
      </Section>

      <Section id="impact" title="Implementation Impact">
        <p className="text-[1.0625rem]">{cs.impact}</p>
      </Section>

      <Section id="links" title="Link & References">
        <p className="flex flex-wrap gap-x-6">
          {cs.links.map((link) => (
            <TextLink key={link.url} href={link.url}>
              {link.label}
            </TextLink>
          ))}
        </p>
      </Section>
    </main>
  );
}
