"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { content } from "../data/content";
import { Confetti } from "./Particles";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: "easeOut" },
});

/* ---------------- Slide 1: Birthday ---------------- */
export function BirthdaySlide() {
  const { title, subtitle, message } = content.birthday;

  return (
    <div className="slide">
      <Confetti />
      <div className="slide-inner">
        <motion.div
          className="cake"
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 10, delay: 0.2 }}
        >
          🎂
        </motion.div>

        <motion.h1 className="title-script" {...fadeUp(0.5)}>
          {title}
        </motion.h1>

        <motion.h2 className="name" {...fadeUp(1.1)}>
          {content.name}
        </motion.h2>

        <motion.p className="subtitle" {...fadeUp(1.7)}>
          {subtitle}
        </motion.p>

        <motion.p className="message" {...fadeUp(2.4)}>
          {message}
        </motion.p>
      </div>
    </div>
  );
}

/* ---------------- Slide 2: Career ---------------- */
export function CareerSlide() {
  const { title, lines } = content.career;

  return (
    <div className="slide">
      <div className="slide-inner">
        <motion.h2 className="heading" {...fadeUp(0.1)}>
          {title}
        </motion.h2>
        <motion.div
          className="divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        />

        {lines.map((line, i) => (
          <motion.p
            key={i}
            className={`career-line${line.accent ? " accent" : ""}`}
            initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.9 + i * 1.3, duration: 1.1, ease: "easeOut" }}
          >
            {line.text}
          </motion.p>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Slide 3: Memories ---------------- */
function Photo({ photo }) {
  const [failed, setFailed] = useState(false);

  // reset if the photo changes
  useEffect(() => setFailed(false), [photo.src]);

  return (
    <div className="frame">
      {failed ? (
        <span className="placeholder">📸</span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={photo.src}
          alt={photo.caption || "Memory"}
          draggable={false}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export function MemoriesSlide() {
  const { title, photos, closing } = content.memories;
  const [i, setI] = useState(0);

  // auto-advance every 3.5s
  useEffect(() => {
    if (photos.length < 2) return;
    const t = setInterval(() => setI((p) => (p + 1) % photos.length), 3500);
    return () => clearInterval(t);
  }, [photos.length]);

  const photo = photos[i];
  const tilt = i % 2 === 0 ? -3 : 3;

  return (
    <div className="slide">
      <div className="slide-inner">
        <motion.h2 className="heading" {...fadeUp(0.1)}>
          {title}
        </motion.h2>

        {photo && (
          <div style={{ minHeight: 0 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                className="polaroid"
                initial={{ opacity: 0, scale: 0.85, rotate: tilt * 3, y: 30 }}
                animate={{ opacity: 1, scale: 1, rotate: tilt, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotate: -tilt * 2, y: -20 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                onClick={() => setI((p) => (p + 1) % photos.length)}
              >
                <Photo photo={photo} />
                <div className="caption">{photo.caption}</div>
              </motion.div>
            </AnimatePresence>

            <div className="mini-dots">
              {photos.map((_, d) => (
                <span key={d} className={d === i ? "on" : ""} />
              ))}
            </div>
          </div>
        )}

        <motion.p className="closing" {...fadeUp(1.2)}>
          {closing}
        </motion.p>

        {content.from && (
          <motion.p className="from" {...fadeUp(1.8)}>
            With love, {content.from} ❤
          </motion.p>
        )}
      </div>
    </div>
  );
}
