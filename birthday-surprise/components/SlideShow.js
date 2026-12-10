"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BirthdaySlide, CareerSlide, MemoriesSlide } from "./Slides";
import { Particles } from "./Particles";

const SLIDES = [BirthdaySlide, CareerSlide, MemoriesSlide];

const variants = {
  enter: (dir) => ({ x: dir >= 0 ? 70 : -70, opacity: 0, filter: "blur(8px)" }),
  center: { x: 0, opacity: 1, filter: "blur(0px)" },
  exit: (dir) => ({ x: dir >= 0 ? -70 : 70, opacity: 0, filter: "blur(8px)" }),
};

export default function SlideShow() {
  const [[index, dir], setPage] = useState([0, 0]);
  const touch = useRef(null);
  const last = SLIDES.length - 1;

  const go = useCallback(
    (d) =>
      setPage((p) => {
        const n = p[0] + d;
        if (n < 0 || n > last) return p;
        return [n, d];
      }),
    [last]
  );

  // keyboard (desktop)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go]);

  // swipe (mobile): only horizontal swipes count, vertical scroll still works
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      go(dx < 0 ? 1 : -1);
    }
  };

  const Current = SLIDES[index];
  const atEnd = index === last;

  return (
    <motion.div
      className="app"
      style={{ position: "absolute" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="bg-anim" />
      <div className="glow one" />
      <div className="glow two" />
      <Particles />

      <AnimatePresence mode="wait" custom={dir}>
        <motion.div
          key={index}
          custom={dir}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: "easeInOut" }}
          style={{ position: "absolute", inset: 0 }}
        >
          <Current />
        </motion.div>
      </AnimatePresence>

      <div className="nav">
        <button
          className="nav-btn"
          onClick={() => go(-1)}
          disabled={index === 0}
          aria-label="Previous"
        >
          ←
        </button>

        <div className="dots">
          {SLIDES.map((_, d) => (
            <span key={d} className={`dot${d === index ? " on" : ""}`} />
          ))}
        </div>

        {atEnd ? (
          <button
            className="nav-btn next"
            onClick={() => setPage([0, -1])}
            aria-label="Watch again"
          >
            ↺
          </button>
        ) : (
          <button
            className="nav-btn next"
            onClick={() => go(1)}
            aria-label="Next"
          >
            →
          </button>
        )}
      </div>
    </motion.div>
  );
}
