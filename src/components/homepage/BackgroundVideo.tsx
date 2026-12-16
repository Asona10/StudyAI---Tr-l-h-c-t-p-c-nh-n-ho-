import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../../hooks/useMotionPreferences';

const POSTER_SRC = '/media/hero-poster.webp';
const FALLBACK_POSTER_SRC =
  '/src/assets/images/hero_socratia_poster_1796369863917.jpg';

export function BackgroundVideo() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [posterSrc, setPosterSrc] = useState(POSTER_SRC);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || shouldReduceMotion) return;

    const attempt = el.play();
    if (attempt && typeof attempt.catch === 'function') {
      attempt.catch(() => {
        // Browser autoplay blocked: fall back cleanly to static poster without throwing
        setVideoFailed(true);
      });
    }
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || videoFailed) {
    return (
      <div className="absolute inset-0 overflow-hidden bg-[#101B2A]">
        <img
          src={posterSrc}
          alt="Abstract scientific light waves refracting across deep midnight navy space"
          referrerPolicy="no-referrer"
          onError={() => {
            if (posterSrc !== FALLBACK_POSTER_SRC) {
              setPosterSrc(FALLBACK_POSTER_SRC);
            }
          }}
          className="w-full h-full object-cover object-center opacity-85"
        />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#101B2A]">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={posterSrc}
        aria-hidden="true"
        onError={() => setVideoFailed(true)}
        className="w-full h-full object-cover object-center"
      >
        <source src="/media/hero-video.webm" type="video/webm" />
        <source src="/media/hero-video.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
