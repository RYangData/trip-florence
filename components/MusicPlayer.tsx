"use client";

import { useEffect, useRef, useState } from "react";
import { useLang, pick } from "@/lib/i18n/lang";

// Public-domain Renaissance recordings (Wikimedia Commons, MP3 transcodes for
// broad browser support incl. Safari). Verified reachable at build time.
const PLAYLIST = [
  {
    title: "Gagliarda XXII (Attaignant, 1547)",
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/8c/01GagliardeXXIIAttaignant.ogg/01GagliardeXXIIAttaignant.ogg.mp3",
  },
  {
    title: "Bergeret sans roch (Susato)",
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/84/Bergeret_sans_roch.ogg/Bergeret_sans_roch.ogg.mp3",
  },
  {
    title: "Stone Galliard for Henry (Axletree)",
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/49/Axletree_-_03_-_Stone_Galliard_For_Henry.ogg/Axletree_-_03_-_Stone_Galliard_For_Henry.ogg.mp3",
  },
  {
    title: "Flow, my tears (Dowland)",
    src: "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/73/Flow%2C_my_tears.ogg/Flow%2C_my_tears.ogg.mp3",
  },
];

export function MusicPlayer() {
  const { lang } = useLang();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [idx, setIdx] = useState(0);

  // Set up the audio element once.
  useEffect(() => {
    const a = new Audio(PLAYLIST[0].src);
    a.volume = 0.35;
    a.preload = "none";
    audioRef.current = a;
    const onEnded = () => setIdx((i) => (i + 1) % PLAYLIST.length);
    a.addEventListener("ended", onEnded);
    return () => {
      a.removeEventListener("ended", onEnded);
      a.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When the track index changes, load it and (if playing) continue.
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.src = PLAYLIST[idx].src;
    if (playing) a.play().catch(() => setPlaying(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  // Toggle needs a user gesture — browsers block autoplay, so play() lives here.
  function toggle() {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }

  function next() {
    setIdx((i) => (i + 1) % PLAYLIST.length);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
      {playing && (
        <button
          onClick={next}
          title={pick(lang, "Next piece", "下一曲")}
          className="grid h-9 w-9 place-items-center rounded-full border border-gold/40 bg-panel/90 text-goldsoft shadow-lg backdrop-blur transition hover:bg-panel"
        >
          ⏭
        </button>
      )}
      <button
        onClick={toggle}
        title={
          playing
            ? pick(lang, `Playing: ${PLAYLIST[idx].title} — tap to pause`, `正在播放：${PLAYLIST[idx].title} — 点击暂停`)
            : pick(lang, "Play Renaissance music ♪", "播放文艺复兴音乐 ♪")
        }
        className="flex items-center gap-2 rounded-full border border-gold/50 bg-panel/90 px-4 py-2 text-sm font-semibold text-goldsoft shadow-lg backdrop-blur transition hover:border-gold hover:bg-panel"
      >
        <span className={`text-base ${playing ? "animate-pulse" : ""}`}>{playing ? "♫" : "♪"}</span>
        <span className="hidden sm:inline">
          {playing ? pick(lang, "Music on", "音乐开") : pick(lang, "Renaissance music", "文艺复兴音乐")}
        </span>
      </button>
    </div>
  );
}
