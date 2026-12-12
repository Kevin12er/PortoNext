import FeaturedProject from "@/components/ui/featured-project";
import ProjectCard from "@/components/ui/project-card";
import Section from "@/components/ui/section";
import SectionTitle from "@/components/ui/section-title";
import { projects } from "@/data/portofolio";

export default function Portofolio() {
  const [featured, ...others] = projects;

  return (
    <Section id="projects" labelledBy="projects-title" className="pt-10 md:pt-14">
      <SectionTitle
        id="projects-title"
        note="One full-stack product, one storefront, one game collection and one API."
      >
        Projects
      </SectionTitle>

      <FeaturedProject project={featured} />

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {others.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
