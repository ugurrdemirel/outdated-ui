"use client";

import { useEffect, useRef, useState } from "react";

type BgsoundStatus = "on" | "off" | "blocked";

/**
 * The invisible `<bgsound src="canyon.mid" loop="infinite">`, reborn.
 * On mount it tries to autoplay — and 2026 browsers refuse until a human
 * clicks, so when `showBadge` is on you get one small "♪ now playing"
 * button in the corner. The era asked no questions; ours is allowed one
 * click.
 */
export function Bgsound({
  src,
  loop = true,
  volume = 0.5,
  title = "canyon.mid",
  showBadge = true,
}: {
  src: string;
  loop?: boolean;
  /** 0–1. The era played everything at full blast; ours can be told not to. */
  volume?: number;
  /** Shown on the badge — a `.mid` file name, ideally. */
  title?: string;
  showBadge?: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [status, setStatus] = useState<BgsoundStatus>("off");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    let cancelled = false;
    audio
      .play()
      .then(() => {
        if (!cancelled) setStatus("on");
      })
      .catch(() => {
        if (!cancelled) setStatus("blocked");
      });
    return () => {
      cancelled = true;
      audio.pause();
    };
  }, [src, volume, loop]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (status === "on") {
      audio.pause();
      setStatus("off");
    } else {
      audio
        .play()
        .then(() => setStatus("on"))
        .catch(() => setStatus("blocked"));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop={loop} preload="auto" />
      {showBadge ? (
        <button type="button" className="oui-bgsound-badge" onClick={toggle}>
          <span aria-hidden="true">♪</span> {title}
          <span className="oui-bgsound-state">
            {status === "on" ? "· playing" : status === "off" ? "· paused" : "· click to play"}
          </span>
        </button>
      ) : null}
    </>
  );
}
