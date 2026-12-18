import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { P, num } from "../content";
import { blurUp, inView, stagger } from "./motion";

/** A gold line that draws itself down the timeline as you scroll. */
export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  return <section className="section" id="journey">
    <motion.div variants={stagger(0.12)} {...inView}>
      <motion.div className="eyebrow" variants={blurUp}>{num("journey")} / Journey</motion.div>
      <motion.h2 className="section-title gold" variants={blurUp}>The timeline</motion.h2>
    </motion.div>
    <div className="timeline" ref={ref}>
      <div className="rail"><motion.i style={{ scaleY: scrollYProgress }} /></div>
      {P.experience.map((j) => <motion.div className="job" key={j.role + j.place} variants={stagger(0.1)} {...inView}>
        <motion.div className="when" variants={blurUp}>{j.period}</motion.div>
        <motion.div className="body" variants={blurUp}>
          <h3 className="silver">{j.role}</h3>
          <h4>{j.place}</h4>
          <ul>{j.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
        </motion.div>
      </motion.div>)}
    </div>
  </section>;
}
