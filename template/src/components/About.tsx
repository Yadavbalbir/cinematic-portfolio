import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { P, num } from "../content";
import { blurUp, inView, stagger } from "./motion";

/** Portrait that tilts toward the mouse with a moving glare, next to the story. */
export function About() {
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 140, damping: 18 });
  const glare = useTransform([mx, my] as never, ([x, y]: number[]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,240,214,0.35), transparent 55%)`);
  return <section className="section about" id="about">
    <motion.div className="portrait" variants={blurUp} {...inView}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height); }}
      onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}>
      <motion.div className="frame" style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}>
        {P.media.photo ? <img src={P.media.photo} alt={P.name} /> : <div className="empty"><span className="gold">{P.name.charAt(0)}</span></div>}
        <motion.div className="glare" style={{ background: glare }} />
      </motion.div>
    </motion.div>
    <motion.div variants={stagger(0.12)} {...inView}>
      <motion.div className="eyebrow" variants={blurUp}>{num("about")} / About</motion.div>
      <motion.h2 className="section-title gold" variants={blurUp}>The story</motion.h2>
      <motion.h3 variants={blurUp}>{P.about.title}</motion.h3>
      {P.about.paragraphs.map((p) => <motion.p key={p} variants={blurUp}>{p}</motion.p>)}
      <motion.dl className="facts" variants={blurUp}>
        {P.about.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
      </motion.dl>
    </motion.div>
  </section>;
}
