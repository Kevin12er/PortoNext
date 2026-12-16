import Section from "@/components/ui/section";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-5">
        <p>
          Before code, I packed coffee orders. It taught me attention to detail,
          and I try to bring the same habit to every pull request.
        </p>
        <p>
          I value honest self-assessment: I ask for help early and give
          realistic progress updates. Building LearnBridge is where my skills
          came together, from responsive, mobile-first interfaces to REST APIs
          tested in Postman, and I’m ready to contribute to a team and keep
          growing through real work.
        </p>
        <p className="text-muted">
          I can take on REST API development, database modeling, authentication
          and authorization, responsive web design, unit testing and
          deployment.
        </p>
      </div>
    </Section>
  );
}
