import Disclosure from "@/components/ui/disclosure";
import Status from "@/components/ui/status";
import TextLink from "@/components/ui/text-link";
import { getCaseStudy } from "@/data/case-studies";
import type { Project } from "@/data/portofolio";

type ProjectItemProps = {
  project: Project;
  defaultOpen?: boolean;
};

export default function ProjectItem({
  project,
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

  return (
    <Disclosure
      title={project.title}
      status={<Status live={Boolean(project.liveUrl)} />}
      defaultOpen={defaultOpen}
    >
      <p>{intro}</p>

      {project.problem && project.solution && (
        <>
          <p>
            <em className="italic">The problem.</em> {project.problem}
          </p>
          <p>
            <em className="italic">What I built.</em> {project.solution}
          </p>
        </>
      )}

      <p className="font-mono text-[13px] text-muted">
        {project.tech.join(", ")}
      </p>

      <p className="flex flex-wrap gap-x-6">
        {links.map((link) => (
          <TextLink key={link.url} href={link.url}>
            {link.label}
          </TextLink>
        ))}
        <TextLink href={`/portofolio/${project.id}`}>Case study</TextLink>
      </p>
    </Disclosure>
  );
}
