import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudy, caseStudies } from "@/data/case-studies";
import TextLink from "@/components/ui/text-link";

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ id: cs.id }));
}

type PointListProps = {
  title: string;
  points: string[];
};

function PointList({ title, points }: PointListProps) {
  return (
    <section className="border-t border-line pt-6">
      <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      <ul className="mt-4 list-disc space-y-2.5 pl-5 text-muted marker:text-dim">
        {points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </section>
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
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-10 md:py-16">
      <nav className="mb-10 flex items-center gap-2 text-muted">
        <Link href="/#projects" className="underline underline-offset-4">
          Back to Projects
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-foreground">{cs.title}</span>
      </nav>

      <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl">
        {cs.title}
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted">{cs.excerpt}</p>

      <div className="mt-14 space-y-12">
        <section className="border-t border-line pt-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            Project Overview
          </h2>
          <p className="mt-4 text-muted">{cs.overview}</p>
        </section>

        <PointList title={cs.problem.title} points={cs.problem.points} />
        <PointList title={cs.solution.title} points={cs.solution.points} />
        {cs.capabilities && (
          <PointList
            title={cs.capabilities.title}
            points={cs.capabilities.points}
          />
        )}

        <section className="border-t border-line pt-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            Technical Stack
          </h2>
          <dl className="mt-4 border-b border-line">
            {Object.entries(cs.techStack).map(([category, items]) => (
              <div
                key={category}
                className="grid gap-1 border-t border-line py-4 md:grid-cols-[8rem_1fr] md:gap-8"
              >
                <dt className="font-medium capitalize text-foreground">
                  {category}
                </dt>
                <dd className="m-0 text-[15px] text-muted">
                  {items.join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-t border-line pt-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            Implementation Impact
          </h2>
          <p className="mt-4 text-muted">{cs.impact}</p>
        </section>

        <section className="border-t border-line pt-6">
          <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
            Link & References
          </h2>
          <ul className="mt-2 flex flex-wrap gap-x-6">
            {cs.links.map((link) => (
              <li key={link.url}>
                <TextLink href={link.url}>{link.label}</TextLink>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
