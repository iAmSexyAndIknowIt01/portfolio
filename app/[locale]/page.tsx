import { useTranslations } from "next-intl";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  const t = useTranslations("Nav");

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-50 -translate-y-20 rounded-lg bg-accent px-4 py-2 text-background focus:translate-y-0"
      >
        {t("skip")}
      </a>
      <Navbar />
      <main id="main" className="mx-auto max-w-5xl px-5 sm:px-8">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <About />
        <Contact />
      </main>
    </>
  );
}
