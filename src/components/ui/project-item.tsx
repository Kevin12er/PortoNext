import Image from "next/image";
import Status from "@/components/ui/status";
import TextLink from "@/components/ui/text-link";
import { getCaseStudy } from "@/data/case-studies";
import type { Project } from "@/data/portofolio";

type ProjectItemProps = {
  project: Project;
  index: number;
  defaultOpen?: boolean;
};

const truncate = (text: string, maxLen: number) =>
  text.length > maxLen ? text.slice(0, maxLen - 1) + "…" : text;

export default function ProjectItem({
  project,
  index,
  defaultOpen = false,
}: ProjectItemProps) {
  const caseStudy = getCaseStudy(project.id);
  const intro = project.problem
    ? (caseStudy?.excerpt ?? project.description)
    : project.description;
  const links = caseStudy?.links ?? [
    ...(project.liveUrl ? [{ label: "Live demo", url: project.liveUrl }] : []),
    ...(project.githubUrl ? [{ label: "Source", url: project.githubUrl }] : []),
  ];
  const host = (project.liveUrl ?? "")
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");

  return (
    <details
      open={defaultOpen}
      className="border-t border-line last:border-b"
    >
      <summary className="group/summary grid min-h-11 cursor-pointer list-none grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 py-6 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:gap-x-6 [&::-webkit-details-marker]:hidden">
        <span className="font-mono text-[13.5px] text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span>
          <span className="block text-[length:clamp(1.8rem,4vw,2.8rem)] leading-[1.08] tracking-[-0.022em] transition-colors group-hover/summary:text-accent">
            {project.title}
          </span>
          {project.category && (
            <span className="mt-1 block font-mono text-[13.5px] text-muted">
              {project.category}
            </span>
          )}
        </span>
        <span className="flex items-baseline gap-5 font-mono text-[13.5px]">
          <Status live={Boolean(project.liveUrl)} />
          <span aria-hidden="true" className="project-marker text-muted" />
        </span>
      </summary>

      <div
        className={`grid gap-8 pb-12 md:pl-16 md:gap-x-16 ${
          project.image ? "md:grid-cols-[1.45fr_1fr]" : ""
        }`}
      >
        {project.image && (
          <div className="self-start overflow-hidden rounded-sm border border-line">
            {host && (
              <p className="truncate text-center border-b border-line px-3.5 py-2 font-mono text-[12.5px] text-muted">
                {host}
              </p>
            )}
            <Image
              src={project.image}
              alt={`Screenshot of ${project.title}`}
              width={1349}
              height={613}
              sizes="(min-width: 768px) 55vw, 100vw"
              className="block h-auto w-full object-cover object-top"
            />
          </div>
        )}

        <div className="max-w-160">
          <p>{truncate(intro, 240)}</p>

          <dl className="mt-6">
            <dt className="font-mono text-[13.5px] text-muted">Stack</dt>
            <dd className="m-0 text-[1.05rem] flex flex-wrap gap-2">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono text-muted border border-[var(--line)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {tech}
                </span>
              ))}
            </dd>
          </dl>

          <div className="mt-4 flex flex-wrap gap-x-6 text-base">
            {links.map((link) => (
              <TextLink key={link.url} href={link.url}>
                {link.label}
              </TextLink>
            ))}
            <TextLink href={`/portofolio/${project.id}`}>Case study</TextLink>
          </div>
        </div>
      </div>
    </details>
  );
}
