import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { P, num, type Project } from "../content";
import { Title } from "./Title";
import { blurUp, inView } from "./motion";

/** Film-poster cards that stick and stack like a deck, tilt toward the mouse and catch a sweep of light. */
export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = P.projects.length;
  return <section className="section" id="work" style={{ paddingBottom: 40 }}>
    <div className="projects-head">
      <div>
        <motion.div className="eyebrow" variants={blurUp} {...inView}>{num("work")} / Selected work</motion.div>
        <Title text="Now showing" />
      </div>
      <motion.p variants={blurUp} {...inView}>Things I have built and shipped. Scroll to flip through them.</motion.p>
    </div>
    <div className="stack" ref={ref}>
      {P.projects.map((p, i) => <Card key={p.title} p={p} i={i} n={n} progress={scrollYProgress} />)}
    </div>
  </section>;
}

function Card({ p, i, n, progress }: { p: Project; i: number; n: number; progress: MotionValue<number> }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - 1 - i) * 0.05]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 1) / n)], [0, i === n - 1 ? 0 : 0.5]);
  const numY = useTransform(progress, [Math.max(0, (i - 1) / n), Math.min(1, (i + 1) / n)], [80, -40]);
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [4, -4]), { stiffness: 120, damping: 16 });
  const ry = useSpring(useTransform(mx, [0, 1], [-5, 5]), { stiffness: 120, damping: 16 });
  const light = useTransform([mx, my] as never, ([x, y]: number[]) => `radial-gradient(600px circle at ${x * 100}% ${y * 100}%, rgba(255,226,180,0.10), transparent 45%)`);
  const no = String(i + 1).padStart(2, "0");
  return <div className="stack-slot" style={{ perspective: 1400 }}>
    <motion.article className="card" style={{ scale, rotateX: rx, rotateY: ry, top: `calc(9vh + ${i * 26}px)` }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height); }}
      onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}>
      <div className="poster">
        {p.image ? <img src={p.image} alt={p.title} /> : <><div className="art" /><div className="rays" /><motion.div className="num gold" style={{ y: numY }}>{no}</motion.div></>}
        <div className="sprockets left" /><div className="sprockets right" />
        <div className="sweep" />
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
      <motion.div className="card-light" style={{ background: light }} />
      <motion.div style={{ position: "absolute", inset: 0, background: "#000", opacity: dim, pointerEvents: "none" }} />
    </motion.article>
  </div>;
}
