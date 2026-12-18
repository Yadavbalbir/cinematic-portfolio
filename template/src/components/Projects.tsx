import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { P, num, type Project } from "../content";
import { blurUp, inView, stagger } from "./motion";

/** Each project is a film-poster card. Cards stick and stack; the ones underneath shrink back like a deck. */
export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = P.projects.length;
  return <section className="section" id="work" style={{ paddingBottom: 40 }}>
    <motion.div className="projects-head" variants={stagger(0.12)} {...inView}>
      <div>
        <motion.div className="eyebrow" variants={blurUp}>{num("work")} / Selected work</motion.div>
        <motion.h2 className="section-title gold" variants={blurUp}>Now showing</motion.h2>
      </div>
      <motion.p variants={blurUp}>Things I have built and shipped. Scroll to flip through them.</motion.p>
    </motion.div>
    <div className="stack" ref={ref}>
      {P.projects.map((p, i) => <Card key={p.title} p={p} i={i} n={n} progress={scrollYProgress} />)}
    </div>
  </section>;
}

function Card({ p, i, n, progress }: { p: Project; i: number; n: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 1) / n)], [0, i === n - 1 ? 0 : 0.45]);
  const num = String(i + 1).padStart(2, "0");
  return <div className="stack-slot">
    <motion.article className="card" style={{ scale, top: `calc(9vh + ${i * 26}px)` }}>
      <div className="poster">
        {p.image ? <img src={p.image} alt={p.title} /> : <><div className="art" /><div className="rays" /><div className="num gold">{num}</div></>}
      </div>
      <div className="info">
        <div>
          <div className="meta"><span>{p.tag}</span><span>{p.year}</span></div>
          <h3 className="silver">{p.title}</h3>
          <p className="desc">{p.description}</p>
          <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
        </div>
        {p.link && <a className="btn" href={p.link} target="_blank" rel="noreferrer" style={{ alignSelf: "flex-start" }}>View project <span className="arrow">↗</span></a>}
      </div>
      <motion.div style={{ position: "absolute", inset: 0, background: "#000", opacity: dim, pointerEvents: "none" }} />
    </motion.article>
  </div>;
}
