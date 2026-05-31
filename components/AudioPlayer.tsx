"use client";
import { useRef, useState, useEffect } from "react";

const BAR_HEIGHTS = [3, 5, 2, 6, 4, 3, 5, 2];

export default function AudioPlayer() {
  const [playing, setPlaying] = useState(false);
  const [tick, setTick] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio("/audio/cafe.mp3");
    audio.loop = true;
    audio.volume = 0.35;
    audioRef.current = audio;
    audio.play().then(() => setPlaying(true)).catch(() => {});
    return () => {
      audio.pause();
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setTick((t) => t + 1), 180);
    return () => clearInterval(id);
  }, [playing]);

  function toggle() {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      title={playing ? "Pause cafe ambiance" : "Play cafe ambiance"}
      className={`audio-btn${playing ? " audio-btn--playing" : ""}`}
    >
      {playing ? (
        <>
          <span className="audio-btn__bars">
            {BAR_HEIGHTS.map((h, i) => {
              const px = (((h + tick + i) % 6) + 2) * 2;
              return (
                <span key={i} className={`audio-btn__bar bar-h-${px}`} />
              );
            })}
          </span>
          CAFE MODE ON
        </>
      ) : (
        <>♪ CAFE RADIO</>
      )}
    </button>
  );
}
