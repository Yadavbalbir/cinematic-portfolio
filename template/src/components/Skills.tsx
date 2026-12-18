import { motion } from "framer-motion";
import { P, num } from "../content";
import { blurUp, inView, stagger } from "./motion";

/** Skills set like a film's end credits: the role on the left, the names on the right. */
export function Skills() {
  return <section className="section center" id="skills">
    <motion.div variants={stagger(0.12)} {...inView}>
      <motion.div className="eyebrow" variants={blurUp}>{num("skills")} / Skills</motion.div>
      <motion.h2 className="section-title gold" variants={blurUp}>The credits</motion.h2>
    </motion.div>
    <motion.dl className="credits" variants={stagger(0.1, 0.2)} {...inView}>
      {P.skills.map((g) => <motion.div className="credit" key={g.group} variants={blurUp}>
        <dt>{g.group}</dt><i className="dot" /><dd>{g.items.map((s) => <span key={s}>{s}</span>)}</dd>
      </motion.div>)}
    </motion.dl>
  </section>;
}
