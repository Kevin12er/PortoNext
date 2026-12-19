import InfoRow from "@/components/ui/info-row";
import Section from "@/components/ui/section";
import TextLink from "@/components/ui/text-link";

// Education first, then work. Details of each job are in the PDF.
const timeline = [
  {
    title: "RevoU Fullstack Software Engineer",
    period: "2026",
    description:
      "Intensive program on modern web apps, APIs, databases and deployment.",
  },
  {
    title: "Sarjanawiyata Tamansiswa University",
    period: "2016 — 2021",
    description: "Yogyakarta",
  },
  { title: "J&T Warehouse", period: "2022 — 2024" },
  { title: "Space Roastery", period: "2021 — 2022" },
  {
    title: "Teacher internship",
    period: "2020 — 2021",
    description: "SMP N 2 Sewon, Bantul, Yogyakarta",
  },
];

export default function Resume() {
  return (
    <Section id="resume" title="Education and experience" side>
      <dl>
        {timeline.map((item) => (
          <InfoRow key={item.title} label={item.period}>
            <b className="font-medium">{item.title}</b>
            {item.description && (
              <p className="max-w-[34rem] text-[1.0625rem] text-muted">
                {item.description}
              </p>
            )}
          </InfoRow>
        ))}
      </dl>
      <p className="mt-4">
        <TextLink href="/Kevin_ATS_CV.pdf">Download the full resume (PDF)</TextLink>
      </p>
    </Section>
  );
}
