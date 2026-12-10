"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

// Plain dark page with "For You" for 5 seconds
export default function Intro({ onDone, duration = 5000 }) {
  useEffect(() => {
    const t = setTimeout(onDone, duration);
    return () => clearTimeout(t);
  }, [onDone, duration]);

  const letters = "For You".split("");

  return (
    <motion.div
      className="center-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
    >
      <h1 className="intro-text" aria-label="For You">
        {letters.map((ch, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            style={{ display: "inline-block", whiteSpace: "pre" }}
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.5 + i * 0.18, duration: 0.9, ease: "easeOut" }}
          >
            {ch}
          </motion.span>
        ))}
      </h1>
      <motion.div
        className="intro-heart"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1 }}
      >
        ❤
      </motion.div>
    </motion.div>
  );
}
