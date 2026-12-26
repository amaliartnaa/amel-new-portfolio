'use client';

import { useReducedMotion } from 'framer-motion';
import React, { useEffect, useRef } from 'react';

/**
 * A silent, looping screen recording for notes. It needs a poster image with
 * the same name, such as demo.jpg next to demo.mp4.
 */
export default function NoteVideo({
  src,
  label,
}: {
  src: string;
  label: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return;

    // Plays only while it is on the screen, so it loads when it is needed.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // The controls remain available when the browser blocks autoplay.
          video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={src.replace(/\.mp4$/, '.jpg')}
      aria-label={label}
      preload='none'
      controls
      loop
      muted
      playsInline
      className='h-auto w-full rounded-2xl border border-neutral-800'
    />
  );
}
