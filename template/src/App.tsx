import Lenis from "lenis";
import { useEffect, useState } from "react";
import { P } from "./content";
import { About } from "./components/About";
import { Ambient } from "./components/Ambient";
import { Marquee } from "./components/Marquee";
import { Contact } from "./components/Contact";
import { Cursor } from "./components/Cursor";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Intro } from "./components/Intro";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";

export default function App() {
  const [ready, setReady] = useState(false);
  useEffect(() => { document.title = `${P.name} | Portfolio`; }, []);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true });
    let raf = 0;
    const tick = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a[href^='#']");
      if (!a) return;
      e.preventDefault();
      const id = a.getAttribute("href")!;
      lenis.scrollTo(id === "#top" ? 0 : id, { offset: -10 });
    };
    document.addEventListener("click", click);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); document.removeEventListener("click", click); };
  }, []);
  return <>
    <Intro name={P.name} onDone={() => setReady(true)} />
    <Cursor />
    <Ambient />
    <Nav brand={P.brand} hide={[!P.projects.length && "#work", !P.skills.length && "#skills", !P.experience.length && "#journey"]} />
    <main>
      <Hero ready={ready} />
      <About />
      {P.projects.length > 0 && <Marquee items={P.projects.map((p) => p.title)} />}
      {P.projects.length > 0 && <Projects />}
      {P.skills.length > 0 && <Skills />}
      {P.experience.length > 0 && <Experience />}
      <Contact />
    </main>
    <div className="vignette" aria-hidden />
    <div className="grain" aria-hidden />
  </>;
}
