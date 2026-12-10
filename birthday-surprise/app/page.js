"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { content } from "../data/content";
import Gate from "../components/Gate";
import Intro from "../components/Intro";
import SlideShow from "../components/SlideShow";

const MAX_VOLUME = 0.85;

export default function Home() {
  const [stage, setStage] = useState("gate"); // gate -> intro -> slides
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);
  const fadeRef = useRef(null);

  useEffect(() => () => clearInterval(fadeRef.current), []);

  const fadeIn = (audio) => {
    clearInterval(fadeRef.current);
    let v = 0;
    fadeRef.current = setInterval(() => {
      v = Math.min(v + 0.05, MAX_VOLUME);
      audio.volume = v;
      if (v >= MAX_VOLUME) clearInterval(fadeRef.current);
    }, 200);
  };

  // The tap on the first screen starts the music (browsers require a tap)
  const start = () => {
    const audio = audioRef.current;
    if (audio) {
      try {
        audio.volume = 0;
      } catch (e) {}
      audio
        .play()
        .then(() => {
          setPlaying(true);
          fadeIn(audio);
        })
        .catch(() => setPlaying(false));
    }
    setStage("intro");
  };

  const toSlides = useCallback(() => setStage("slides"), []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        audio.volume = MAX_VOLUME;
      } catch (e) {}
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <main className="app">
      <audio ref={audioRef} src={content.song} loop preload="auto" playsInline />

      <AnimatePresence mode="wait">
        {stage === "gate" && <Gate key="gate" onOpen={start} />}
        {stage === "intro" && <Intro key="intro" onDone={toSlides} />}
        {stage === "slides" && <SlideShow key="slides" />}
      </AnimatePresence>

      {stage !== "gate" && (
        <button
          className="music-btn"
          onClick={toggleMusic}
          aria-label={playing ? "Pause music" : "Play music"}
        >
          {playing ? "🔊" : "🔇"}
        </button>
      )}
    </main>
  );
}
