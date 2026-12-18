import { motion } from "framer-motion";
import { P, num } from "../content";
import { blurUp, inView, stagger } from "./motion";

export function Contact() {
  const year = new Date().getFullYear();
  return <>
    <section className="section contact" id="contact">
      <div className="glow" />
      <motion.div variants={stagger(0.14)} {...inView} style={{ position: "relative" }}>
        <motion.div className="eyebrow" variants={blurUp} style={{ justifyContent: "center" }}>{num("contact")} / Contact</motion.div>
        <motion.h2 variants={blurUp}>{P.contact.heading.map((l, i) => <span key={l} className={i ? "gold" : "silver"}>{l}</span>)}</motion.h2>
        <motion.p className="lead" variants={blurUp}>{P.contact.text}</motion.p>
        {P.contact.email && <motion.div variants={blurUp}><a className="btn" href={`mailto:${P.contact.email}`}>{P.contact.email} <span className="arrow">↗</span></a></motion.div>}
        <motion.div className="links" variants={blurUp}>
          {P.contact.links.map((l) => <a key={l.label} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>)}
        </motion.div>
      </motion.div>
    </section>
    <footer className="footer"><span>© {year} {P.name}</span><span>Built with Claude Code</span></footer>
  </>;
}
