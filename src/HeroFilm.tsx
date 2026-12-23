import { useRef, useState, useEffect } from "react";
import { Pause, Play } from "lucide-react";
import campus from "./campus.jpg";
export function HeroFilm({ ta }: { ta: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, set] = useState(false);
  useEffect(() => {
    const el = ref.current!;
    el.muted = true;
    el.volume = 0;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      el.play().catch(() => set(false));
  }, []);
  return (
    <>
      <video
        ref={ref}
        className="heroVideo"
        poster={campus}
        playsInline
        muted
        loop
        preload="auto"
        onPause={() => set(false)}
        onPlay={() => set(true)}
        aria-hidden="true"
        src="/videos/hero.mp4"
      />
      <button
        className="heroControl"
        aria-label={
          playing
            ? ta
              ? "இடைநிறுத்து"
              : "Pause video"
            : ta
              ? "இயக்கு"
              : "Play video"
        }
        onClick={() => {
          const el = ref.current!;
          if (el.paused) el.play().catch(() => set(false));
          else el.pause();
        }}
      >
        {playing ? (
          <Pause size={17} fill="currentColor" />
        ) : (
          <Play size={17} fill="currentColor" />
        )}
      </button>
    </>
  );
}
