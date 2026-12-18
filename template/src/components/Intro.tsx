import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { EASE } from "./motion";

/** Opening title card, then black letterbox bars slide away to reveal the hero. Plays once per visit. */
export function Intro({ name, onDone }: { name: string; onDone: () => void }) {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [phase, setPhase] = useState<"card" | "open" | "gone">(reduce ? "gone" : "card");
  useEffect(() => {
    if (reduce) { onDone(); return; }
    const a = setTimeout(() => { setPhase("open"); onDone(); }, 1300);
    const b = setTimeout(() => setPhase("gone"), 2500);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (phase === "gone") return null;
  return <div className="intro" aria-hidden>
    <motion.div className="bar top" animate={{ y: phase === "open" ? "-88%" : 0 }} transition={{ duration: 1.1, ease: EASE }} />
    <motion.div className="bar bottom" animate={{ y: phase === "open" ? "88%" : 0 }} transition={{ duration: 1.1, ease: EASE }} />
    <AnimatePresence>
      {phase === "card" && <motion.div className="card" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.4 } }} transition={{ duration: 0.8 }}>
        <div>
          <motion.p initial={{ letterSpacing: "0.9em", opacity: 0 }} animate={{ letterSpacing: "0.6em", opacity: 1 }} transition={{ duration: 1.4, ease: EASE }}>A portfolio by</motion.p>
          <motion.h2 className="gold" initial={{ opacity: 0, y: 10, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.1, delay: 0.25, ease: EASE }}>{name}</motion.h2>
        </div>
      </motion.div>}
    </AnimatePresence>
  </div>;
}
