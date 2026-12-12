import Avatar from "@/components/ui/avatar";
import Section from "@/components/ui/section";
import ServiceCard from "@/components/ui/service-card";
import { profile } from "@/data/profile";
import { services } from "@/data/service";

export default function About() {
  return (
    <Section
      id="about"
      labelledBy="about-title"
      className="pt-20 md:pt-32"
    >
      <div className="grid gap-10 border-t border-line pt-6 md:grid-cols-[4fr_7fr] md:gap-20">
        <div className="min-w-0 self-start md:sticky md:top-28">
          <h2
            id="about-title"
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl"
          >
            Before code, I packed coffee orders.
          </h2>
          <div className="mt-8">
            <Avatar src="/images/profil.png" alt={`Portrait of ${profile.name}`} />
          </div>
        </div>

        <div className="min-w-0 max-w-xl">
          <div className="space-y-5">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className="mt-14 font-display text-2xl font-bold tracking-tight">
            What I can take on
          </h3>
          <ul className="mt-4 border-b border-line">
            {services.map((service) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
              />
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
