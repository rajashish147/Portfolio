import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import TechnicalSnapshot from "@/components/sections/TechnicalSnapshot";
import About from "@/components/sections/About";
import FieldTrack from "@/components/sections/FieldTrack";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import WhyHireMe from "@/components/sections/WhyHireMe";
import CurrentlySeeking from "@/components/sections/CurrentlySeeking";
import Experience from "@/components/sections/Experience";
import LearningNext from "@/components/sections/LearningNext";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TechnicalSnapshot />
        <About />
        <FieldTrack />
        <Projects />
        <Skills />
        <WhyHireMe />
        <CurrentlySeeking />
        <Experience />
        <LearningNext />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
