import Hero from "@/components/sections/hero";
import Portofolio from "@/components/sections/porto";
import About from "@/components/sections/about";
import Resume from "@/components/sections/resume";
import Techstack from "@/components/sections/tech-stack";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <Portofolio />
      <About />
      <Resume />
      <Techstack />
      <Contact />
    </main>
  );
}
