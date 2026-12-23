import { useEffect, useRef, useState } from "react";
import first from "./school-video.jpg";
import second from "./teachers.jpg";
function Film({
  src,
  title,
  poster,
  ta,
}: {
  src: string;
  title: string;
  poster: string;
  ta: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, set] = useState(false);
  const [err, error] = useState(false);
  useEffect(() => {
    const video = ref.current!;
    video.defaultMuted = true;
    video.muted = true;
    video.volume = 0;
    video.play().catch(() => {});
  }, []);
  return (
    <article>
      <div className="movie">
        <video
          className="w-full h-full"
          ref={ref}
          src={src}
          poster={poster}
          muted
          playsInline
          autoPlay
          loop
          disablePictureInPicture
          onPlay={() => set(true)}
          onPause={() => set(false)}
          onError={() => error(true)}
        />
      </div>
      <h3>{title}</h3>
      {err ? (
        ta ? (
          "காணொளி கிடைக்கவில்லை"
        ) : (
          "Video unavailable"
        )
      ) : (
        <button
          className="underline"
          onClick={() => {
            const v = ref.current!;
            v.paused ? v.play().catch(() => error(true)) : v.pause();
          }}
        >
          {playing ? (ta ? "இடைநிறுத்து" : "Pause") : ta ? "இயக்கு" : "Play"} ·{" "}
          {ta ? "ஒலி இல்லை" : "Muted"}
        </button>
      )}
    </article>
  );
}
export function Videos({ ta }: { ta: boolean }) {
  return (
    <section className="films">
      <h2>{ta ? "பள்ளி காணொளிகள்" : "School videos"}</h2>
      <div className="films-grid">
        <Film
          src="/videos/school.mp4"
          title={ta ? "மழலையர் பள்ளி" : "Mazhalaiyar Matriculation School"}
          poster={first}
          ta={ta}
        />
        <Film
          src="/videos/teachers-day.mp4"
          title={ta ? "ஆசிரியர் தினம்" : "Our school Teachers’ Day"}
          poster={second}
          ta={ta}
        />
      </div>
    </section>
  );
}
