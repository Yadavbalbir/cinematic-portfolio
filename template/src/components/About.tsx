import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { P, num } from "../content";
import { ScrollWords } from "./ScrollWords";
import { Title } from "./Title";
import { blurUp, inView, stagger, EASE } from "./motion";

/** The portrait opens like a camera iris and tilts toward the mouse; the story lights up word by word. */
export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 140, damping: 18 });
  const glare = useTransform([mx, my] as never, ([x, y]: number[]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,240,214,0.35), transparent 55%)`);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], [-30, 30]);
  return <section className="section about" id="about" ref={ref}>
    <motion.div className="portrait" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }}
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height); }}
      onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}>
      <motion.div className="frame" style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        variants={{ hidden: { clipPath: "circle(0% at 50% 45%)" }, show: { clipPath: "circle(75% at 50% 45%)", transition: { duration: 1.6, ease: EASE } } }}>
        <div className="frame-inner">
          {P.media.photo ? <motion.img src={P.media.photo} alt={P.name} style={{ y: drift, scale: 1.12 }} /> : <div className="empty"><span className="gold">{P.name.charAt(0)}</span></div>}
        </div>
        <motion.div className="glare" style={{ background: glare }} />
        <motion.div className="sweep" variants={{ hidden: { x: "-120%" }, show: { x: "120%", transition: { delay: 1.1, duration: 1.6, ease: [0.65, 0, 0.35, 1] } } }} />
      </motion.div>
      <div className="frame-caption"><span>{P.name}</span><span>{P.roles[0]}</span></div>
    </motion.div>
    <div>
      <motion.div className="eyebrow" variants={blurUp} {...inView}>{num("about")} / About</motion.div>
      <Title text="The story" />
      <ScrollWords as="h3" text={P.about.title} />
      {P.about.paragraphs.map((p) => <ScrollWords key={p} text={p} className="story" />)}
      <motion.dl className="facts" variants={stagger(0.12)} {...inView}>
        {P.about.facts.map((f) => <motion.div key={f.label} variants={blurUp}>
          <motion.i className="fact-line" variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.1, ease: EASE } } }} />
          <dt>{f.label}</dt><dd>{f.value}</dd>
        </motion.div>)}
      </motion.dl>
    </div>
  </section>;
}
