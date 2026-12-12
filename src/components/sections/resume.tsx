import Section from "@/components/ui/section";
import SectionTitle from "@/components/ui/section-title";
import TextLink from "@/components/ui/text-link";

const education = [
  {
    title: "RevoU Fullstack Software Engineer",
    period: "2026",
    description:
      "Program intensif yang fokus pada pengembangan aplikasi web modern, API, database, dan deployment.",
  },
  {
    title: "Sarjanawiyata Tamansiswa University of Yogyakarta",
    period: "2016 — 2021",
    description:
      "Lulus dengan fokus pada pengembangan kemampuan analitis, komunikasi, dan kerja tim dalam lingkungan akademik.",
  },
];

const experiences = [
  {
    title: "J&T Warehouse",
    period: "2022 — 2024",
    points: [
      "Managed incoming and outgoing packages.",
      "Scanned items to ensure accurate package processing.",
      "Ensured packages were ready to be shipped to their destinations.",
      "Delivered packages to customers efficiently and on time.",
    ],
  },
  {
    title: "Space Roastery",
    period: "2021 — 2022",
    points: [
      "Weighed coffee beans according to production requirements.",
      "Cleaned and sorted coffee beans.",
      "Packaged coffee products for distribution.",
      "Ensured every package of coffee beans followed the correct shipping route.",
    ],
  },
  {
    title: "Teacher Internship at SMP N 2 Sewon Bantul of Yogyakarta",
    period: "2020 — 2021",
    points: [
      "Taking student attendance in class.",
      "Preparing learning materials in accordance with the curriculum.",
      "Delivering lessons and teaching students according to the schedule and curriculum.",
      "Assigning tasks to students in class and evaluating their progress.",
    ],
  },
];

export default function Resume() {
  return (
    <Section id="resume" labelledBy="resume-title" className="pt-20 md:pt-32">
      <SectionTitle
        id="resume-title"
        note={
          <>
            The short version is in the{" "}
            <TextLink href="/Kevin_ATS_CV.pdf">PDF resume</TextLink>.
          </>
        }
      >
        Resume
      </SectionTitle>

      <div className="mt-10 grid gap-4 md:grid-cols-[4fr_8fr] md:gap-20">
        <h3 className="font-display text-2xl font-bold tracking-tight">
          Education
        </h3>
        <ul className="border-b border-line">
          {education.map((item) => (
            <li
              key={item.title}
              className="grid gap-1 border-t border-line py-5 md:grid-cols-[8rem_1fr] md:gap-8"
            >
              <p className="text-muted">{item.period}</p>
              <div>
                <h4 className="font-medium text-foreground">{item.title}</h4>
                <p className="mt-1 max-w-xl text-[15px] text-muted">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-16 grid gap-4 md:grid-cols-[4fr_8fr] md:gap-20">
        <h3 className="font-display text-2xl font-bold tracking-tight">
          Experience
        </h3>
        <ul className="border-b border-line">
          {experiences.map((item) => (
            <li
              key={item.title}
              className="grid gap-1 border-t border-line py-5 md:grid-cols-[8rem_1fr] md:gap-8"
            >
              <p className="text-muted">{item.period}</p>
              <div>
                <h4 className="font-medium text-foreground">{item.title}</h4>
                <ul className="mt-2 max-w-xl list-disc space-y-1 pl-5 text-[15px] text-muted marker:text-dim">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
