'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A muted, looping clip of a group session. It plays only while on screen and never when the visitor prefers reduced
 * motion (then the poster shows, with native controls to play on request). A visible Pause/Play button and native
 * controls give keyboard and screen-reader users control. Without JavaScript: poster plus native controls.
 * Hidden entirely by FLAGS.coachingVideo (src/lib/flags.ts).
 */
export function CoachingClip({ caption }: { caption: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (entry.isIntersecting && !userPaused) v.play().catch(() => undefined);
        else if (!entry.isIntersecting) v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [userPaused]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      setUserPaused(false);
      v.play().catch(() => undefined);
    } else {
      setUserPaused(true);
      v.pause();
    }
  };

  return (
    <figure className="photo">
      <div className="media-clip">
        <video
          ref={ref}
          muted
          loop
          playsInline
          controls
          preload="none"
          poster="/video/alpha-training-session-poster.jpg"
          width={848}
          height={480}
          aria-label="Avian Singh coaching a small-group floor drill in a home gym, in a black-and-brass grade; the athletes are pixelated and blurred so none can be identified"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/video/alpha-training-session.webm" type="video/webm" />
          <source src="/video/alpha-training-session.mp4" type="video/mp4" />
        </video>
        <button type="button" className="clip-toggle" onClick={toggle}>
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
