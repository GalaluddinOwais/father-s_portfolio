import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BackToTop } from "@/components/back-to-top";
import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { About } from "@/components/sections/about";
import { Education } from "@/components/sections/education";
import { Expertise } from "@/components/sections/expertise";
import { Vaccines } from "@/components/sections/vaccines";
import { Projects } from "@/components/sections/projects";
import { PublicationsPreview } from "@/components/sections/publications-preview";
import { Thesis } from "@/components/sections/thesis";
import { Awards } from "@/components/sections/awards";
import { Training } from "@/components/sections/training";
import { Memberships } from "@/components/sections/memberships";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Education />
        <Expertise />
        <Vaccines />
        <Projects />
        <PublicationsPreview />
        <Thesis />
        <Awards />
        <Training />
        <Memberships />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
