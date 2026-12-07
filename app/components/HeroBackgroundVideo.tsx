"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Background hero video that stays transparent until playback begins,
 * keeping the optimized placeholder image visible while buffering or when reduced motion is preferred.
 */
export default function HeroBackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    // Handle cached video that may already be playing before hydration
    if (!video.paused && video.readyState >= 2) {
      setIsPlaying(true);
    }
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      width={2752}
      height={1536}
      aria-hidden="true"
      onPlaying={() => setIsPlaying(true)}
      className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 pointer-events-none ${
        isPlaying ? "opacity-100" : "opacity-0"
      }`}
    >
      <source src="/hero,ship_compressed.mp4" type="video/mp4" />
    </video>
  );
}

