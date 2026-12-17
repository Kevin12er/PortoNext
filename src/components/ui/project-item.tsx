import Disclosure from "@/components/ui/disclosure";
import Status from "@/components/ui/status";
import TextLink from "@/components/ui/text-link";
import { getCaseStudy } from "@/data/case-studies";
import type { Project } from "@/data/portofolio";

type ProjectItemProps = {
  project: Project;
  defaultOpen?: boolean;
};

// Project item styling using project's existing design tokens
// Dark mode colors from globals.css: #0f0f0e (bg), #ececea (fg), #9a9a97 (muted)

// Helper to safely truncate text
const truncate = (text: string, maxLen: number) =>
  text.length > maxLen ? text.slice(0, maxLen - 1) + "..." : text;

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

  // Truncate description for preview
  const truncatedIntro = truncate(intro, 220);

  return (
    <Disclosure
      title={project.title}
      status={<Status live={Boolean(project.liveUrl)} />}
      defaultOpen={defaultOpen}
    >
      <section className="bg-[var(--background)] border-b border-line pt-2 pb-8">
        <div className="max-w-3xl mx-auto">
          {/* Browser mockup container */}
          <div className="rounded-xl border border-line bg-[color:rgba(255,255,255,0.02)] overflow-hidden mb-6 shadow-2xl">
            {/* Browser top bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-[color:rgba(255,255,255,0.03)] border-b border-line">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-line" />
                <div className="w-2.5 h-2.5 rounded-full bg-line" />
                <div className="w-2.5 h-2.5 rounded-full bg-line" />
              </div>
              <span className="text-[11px] text-[var(--muted)] mono opacity-75">
                {project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, '') : (project.githubUrl || "project.vercel.app")}
              </span>
              <div className="w-10"></div> {/* spacer for centering */}
            </div>

            {/* Project preview image */}
            <div className="h-64 sm:h-72 overflow-hidden flex items-center justify-center bg-[color:rgba(0,0,0,0.2)]">
              <img
                src={`/images/${project.id === "revofun" ? "game" : project.id}.webp`}
                alt={project.title}
                className="w-full h-full object-cover object-top hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>

          {/* Card details */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs uppercase tracking-wider font-mono text-[var(--muted)]">
                {project.category || "Fullstack Project"}
              </span>
              {project.liveUrl && (
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Operational
                </span>
              )}
            </div>

            <p className="text-[var(--foreground)] text-base sm:text-lg leading-relaxed">
              {truncatedIntro}
            </p>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="inline-flex items-center px-2.5 py-1 text-xs font-mono text-[var(--foreground)] bg-[color:rgba(255,255,255,0.04)] border border-line rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action links styled neatly */}
            <div className="pt-3 border-t border-line/50 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {links.map((link) => (
                <TextLink
                  key={link.url}
                  href={link.url}
                >
                  {link.label}
                </TextLink>
              ))}

              <TextLink
                href={`/portofolio/${project.id}`}
              >
                Case study →
              </TextLink>
            </div>
          </div>
        </div>
      </section>
    </Disclosure>
  );
}
