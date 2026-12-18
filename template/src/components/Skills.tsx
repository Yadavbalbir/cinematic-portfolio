import { motion, useScroll, useTransform } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import { P, num } from "../content";
import { Title } from "./Title";
import { blurUp, inView } from "./motion";

/** End credits: the section pins and the credits roll up through the frame as you scroll. */
export function Skills() {
  const ref = useRef<HTMLElement>(null), list = useRef<HTMLDListElement>(null);
  const [h, setH] = useState({ list: 600, view: 800 });
  useLayoutEffect(() => {
    const measure = () => setH({ list: list.current?.offsetHeight ?? 600, view: window.innerHeight });
    measure(); window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], [h.view * 0.62, -h.list + h.view * 0.12]);
  return <section className="credits-roll center" id="skills" ref={ref} style={{ height: `calc(100vh + ${Math.max(h.list, 400) * 1.3}px)` }}>
    <div className="credits-sticky">
      <div className="credits-head">
        <motion.div className="eyebrow" variants={blurUp} {...inView}>{num("skills")} / Skills</motion.div>
        <Title text="The credits" />
      </div>
      <div className="credits-window">
        <motion.dl className="credits" ref={list} style={{ y }}>
          {P.skills.map((g) => <div className="credit" key={g.group}>
            <dt>{g.group}</dt><i className="dot" /><dd>{g.items.map((s) => <span key={s}>{s}</span>)}</dd>
          </div>)}
          <div className="credit-end"><span className="gold">{P.signature}</span></div>
        </motion.dl>
      </div>
    </div>
  </section>;
}
