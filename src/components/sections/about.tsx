import Section from "@/components/ui/section";

export default function About() {
  return (
    <Section id="about" title="About" side>
      <p className="mb-9 max-w-[26ch] text-[length:clamp(1.7rem,3.6vw,2.55rem)] leading-[1.22] tracking-[-0.018em]">
        Before code, I packed <em className="text-accent">coffee</em> orders. It
        taught me attention to detail, and I bring the same habit to every pull
        request.
      </p>
      <div className="grid max-w-[38rem] gap-4 text-muted">
        <p>
          I value honest self-assessment: I ask for help early and give
          realistic progress updates. Building LearnBridge is where my skills
          came together, from responsive, mobile-first interfaces to REST APIs
          tested in Postman.
        </p>
        <p>
          I can take on REST API development, database modeling, authentication
          and authorization, responsive web design, unit testing and
          deployment.
        </p>
      </div>
    </Section>
  );
}
