import { motion } from "framer-motion";
import { EASE } from "./motion";

/** Section title: letters rise out of a mask one by one, then a gold glint sweeps across. */
export function Title({ text, tone = "gold" }: { text: string; tone?: "gold" | "silver" }) {
  return <motion.h2 className="section-title title-anim" aria-label={text} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}
    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035 } } }}>
    {text.split(" ").map((word, wi) => <span className="tw" key={wi} aria-hidden>
      {[...word].map((c, ci) => <span className="tc-mask" key={ci}>
        <motion.span className={`tc ${tone}`} variants={{ hidden: { y: "105%", rotate: 6 }, show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE } } }}>{c}</motion.span>
      </span>)}
    </span>)}
    <motion.span className="glint" aria-hidden variants={{ hidden: { x: "-130%", opacity: 0 }, show: { x: ["-130%", "260%"], opacity: [0, 1, 1, 0], transition: { delay: 0.55, duration: 1.5, ease: [0.65, 0, 0.35, 1] } } }} />
  </motion.h2>;
}
