import { motion, useAnimationFrame, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { P, num } from "../content";
import { Magnetic } from "./Ambient";
import { blurUp, inView, stagger } from "./motion";

/** The headline waits in the dark; your cursor is the spotlight that reveals it in gold. */
export function Contact() {
  const year = new Date().getFullYear();
  const mx = useMotionValue(50), my = useMotionValue(45);
  const sx = useSpring(mx, { stiffness: 90, damping: 20 }), sy = useSpring(my, { stiffness: 90, damping: 20 });
  const lastMove = useRef(0);
  // No mouse (phones) or mouse idle: the spotlight sweeps slowly on its own.
  useAnimationFrame((t) => {
    if (performance.now() - lastMove.current < 2500) return;
    mx.set(50 + Math.sin(t / 1600) * 34); my.set(45 + Math.sin(t / 1100) * 18);
  });
  const mask = useMotionTemplate`radial-gradient(circle at ${sx}% ${sy}%, #000 0%, #000 16%, transparent 38%)`;
  const heading = P.contact.heading.map((l, i) => <span key={l} className={i ? "gold" : "silver"}>{l}</span>);
  return <>
    <section className="section contact" id="contact"
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); lastMove.current = performance.now(); mx.set(((e.clientX - r.left) / r.width) * 100); my.set(((e.clientY - r.top) / r.height) * 100); }}>
      <motion.div className="glow" style={{ left: useMotionTemplate`${sx}%`, top: useMotionTemplate`${sy}%` }} />
      <motion.div variants={stagger(0.14)} {...inView} style={{ position: "relative", width: "100%" }}>
        <motion.div className="eyebrow" variants={blurUp} style={{ justifyContent: "center" }}>{num("contact")} / Contact</motion.div>
        <motion.div className="reveal-wrap" variants={blurUp}>
          <h2 className="dim" aria-label={P.contact.heading.join(" ")}>{heading}</h2>
          <motion.h2 className="lit" aria-hidden style={{ WebkitMaskImage: mask, maskImage: mask }}>{heading}</motion.h2>
        </motion.div>
        <motion.p className="lead" variants={blurUp}>{P.contact.text}</motion.p>
        {P.contact.email && <motion.div variants={blurUp}><Magnetic><a className="btn" href={`mailto:${P.contact.email}`}>{P.contact.email} <span className="arrow">↗</span></a></Magnetic></motion.div>}
        <motion.div className="links" variants={blurUp}>
          {P.contact.links.map((l) => <Magnetic key={l.label}><a href={l.url} target="_blank" rel="noreferrer">{l.label}</a></Magnetic>)}
        </motion.div>
      </motion.div>
    </section>
    <footer className="footer"><span>© {year} {P.name}</span><span>Built with Claude Code</span></footer>
  </>;
}
