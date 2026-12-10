"use client";

import { useEffect, useState } from "react";

const SYMBOLS = ["✨", "💖", "🎈", "⭐", "💜", "🌸"];
const CONFETTI_COLORS = ["#ffd27d", "#ff7eb6", "#c9a7ff", "#fff4e6", "#7ee0ff"];

// Floating hearts / stars / balloons in the background
export function Particles({ count = 16 }) {
  const [items, setItems] = useState([]);

  // generated after mount so server and client HTML always match
  useEffect(() => {
    setItems(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        left: Math.random() * 100,
        size: 14 + Math.random() * 18,
        duration: 9 + Math.random() * 9,
        delay: -Math.random() * 14,
      }))
    );
  }, [count]);

  return (
    <div className="fx" aria-hidden="true">
      {items.map((p) => (
        <span
          key={p.id}
          className="particle"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}

// Falling confetti (used on the birthday slide)
export function Confetti({ count = 36 }) {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    setPieces(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        left: Math.random() * 100,
        w: 6 + Math.random() * 6,
        h: 10 + Math.random() * 8,
        duration: 4 + Math.random() * 4,
        delay: -Math.random() * 6,
      }))
    );
  }, [count]);

  return (
    <div className="fx" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti"
          style={{
            left: `${p.left}%`,
            width: p.w,
            height: p.h,
            background: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
