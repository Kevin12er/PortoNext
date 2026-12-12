import FeaturedProject from "@/components/ui/featured-project";
import ProjectRow from "@/components/ui/project-row";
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

      <ul className="mt-10 border-b border-line">
        {others.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </ul>
    </Section>
  );
}
