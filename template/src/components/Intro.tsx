import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "./motion";

/** Opening title card: gold rules draw out from the centre, the name resolves under a soft glow,
 *  then black letterbox bars slide away to reveal the hero. Plays once per visit. */
export function Intro({ name, onDone }: { name: string; onDone: () => void }) {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [phase, setPhase] = useState<"card" | "open" | "gone">(reduce ? "gone" : "card");
  useEffect(() => {
    if (reduce) { onDone(); return; }
    const a = setTimeout(() => { setPhase("open"); onDone(); }, 1900);
    const b = setTimeout(() => setPhase("gone"), 3300);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (phase === "gone") return null;
  const rule = (d: number) => <motion.i className="tc-rule" initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }} transition={{ duration: 1.2, delay: d, ease: EASE }} />;
  return <div className="intro" aria-hidden>
    <motion.div className="bar top" animate={{ y: phase === "open" ? "-100%" : 0 }} transition={{ duration: 1.1, delay: 0.25, ease: EASE }} />
    <motion.div className="bar bottom" animate={{ y: phase === "open" ? "100%" : 0 }} transition={{ duration: 1.1, delay: 0.25, ease: EASE }} />
    <AnimatePresence>
      {phase === "card" && <motion.div className="title-card" exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)", transition: { duration: 0.3, ease: EASE } }}>
        <motion.div className="tc-glow" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.6, ease: EASE }} />
        <div className="tc-inner">
          <motion.p initial={{ letterSpacing: "1em", opacity: 0 }} animate={{ letterSpacing: "0.55em", opacity: 1 }} transition={{ duration: 1.4, ease: EASE }}>A portfolio by</motion.p>
          {rule(0.2)}
          <motion.h1 className="gold" initial={{ opacity: 0, scale: 1.08, filter: "blur(12px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 1.3, delay: 0.3, ease: EASE }}>{name}</motion.h1>
          {rule(0.45)}
        </div>
      </motion.div>}
    </AnimatePresence>
  </div>;
}
