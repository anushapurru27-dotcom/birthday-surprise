"use client";

import { motion } from "framer-motion";

// Browsers block music until the visitor taps once.
// This tap is what lets the birthday song play automatically afterwards.
export default function Gate({ onOpen }) {
  return (
    <motion.div
      className="center-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
      transition={{ duration: 1 }}
    >
      <div className="gate-gift">🎁</div>
      <p className="gate-text">I made something for you</p>
      <button className="gate-btn" onClick={onOpen}>
        TAP TO OPEN
      </button>
    </motion.div>
  );
}
