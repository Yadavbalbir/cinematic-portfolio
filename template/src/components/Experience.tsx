import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { P, num } from "../content";
import { Title } from "./Title";
import { blurUp, inView, EASE } from "./motion";

/** A gold line draws itself down the timeline with a glowing spark at its tip. */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const tip = useTransform(scrollYProgress, (v) => `${v * 100}%`);
  return <section className="section" id="journey">
    <motion.div className="eyebrow" variants={blurUp} {...inView}>{num("journey")} / Journey</motion.div>
    <Title text="The timeline" />
    <div className="timeline" ref={ref}>
      <div className="rail"><motion.i style={{ scaleY: scrollYProgress }} /><motion.b className="spark" style={{ top: tip }} /></div>
      {P.experience.map((j, k) => <motion.div className="job" key={j.role + j.place} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
        <motion.div className="when" variants={{ hidden: { opacity: 0, x: -30 }, show: { opacity: 1, x: 0, transition: { duration: 1, ease: EASE } } }}>{j.period}</motion.div>
        <motion.div className="body" variants={{ hidden: { opacity: 0, x: 40, filter: "blur(8px)" }, show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 1.1, ease: EASE, delay: 0.1 } } }}>
          <div className="ghost" aria-hidden>{String(k + 1).padStart(2, "0")}</div>
          <h3 className="silver">{j.role}</h3>
          <h4>{j.place}</h4>
          <ul>{j.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
        </motion.div>
      </motion.div>)}
    </div>
  </section>;
}
