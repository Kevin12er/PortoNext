import InfoRow from "@/components/ui/info-row";
import Section from "@/components/ui/section";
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

// Detail tiap pekerjaan ada di PDF; di halaman cukup tempat dan tahun.
const experiences = [
  { title: "J&T Warehouse", period: "2022 — 2024" },
  { title: "Space Roastery", period: "2021 — 2022" },
  {
    title: "Teacher Internship at SMP N 2 Sewon Bantul of Yogyakarta",
    period: "2020 — 2021",
  },
];

export default function Resume() {
  return (
    <Section id="resume" title="Resume">
      <dl className="border-b border-line">
        {education.map((item) => (
          <InfoRow key={item.title} label={item.period}>
            <b className="font-medium">{item.title}</b>
            <p className="text-[1.0625rem] text-muted">{item.description}</p>
          </InfoRow>
        ))}
        {experiences.map((item) => (
          <InfoRow key={item.title} label={item.period}>
            <b className="font-medium">{item.title}</b>
          </InfoRow>
        ))}
      </dl>
      <p className="mt-3">
        <TextLink href="/Kevin_ATS_CV.pdf">Download the full resume (PDF)</TextLink>
      </p>
    </Section>
  );
}
