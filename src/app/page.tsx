import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Training } from "@/components/sections/Training";
import { Extracurricular } from "@/components/sections/Extracurricular";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-hidden">
      <Hero />
      <About />
      <Education />
      <Skills />
      <Training />
      <Extracurricular />
      <Testimonials />
      <Contact />
    </main>
  );
}
