import { useEffect, useState } from "react";

const LINKS = [["About", "#about"], ["Work", "#work"], ["Skills", "#skills"], ["Journey", "#journey"], ["Contact", "#contact"]];

export function Nav({ brand, hide = [] }: { brand: string; hide?: (string | false)[] }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return <header className={`nav${scrolled ? " scrolled" : ""}`}>
    <a className="brand" href="#top">{brand}</a>
    <nav aria-label="Sections"><ul>{LINKS.filter(([, h]) => !hide.includes(h)).map(([l, h]) => <li key={h}><a href={h}>{l.toUpperCase()}</a></li>)}</ul></nav>
    <a className="btn ghost" href="#contact" style={{ padding: "11px 18px" }}>LET'S TALK <span className="arrow">↗</span></a>
  </header>;
}
