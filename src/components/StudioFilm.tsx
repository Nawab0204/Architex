import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

interface StudioFilmProps {
  videoSrc?: string;
  posterSrc?: string;
  title?: string;
  caption?: string;
}

export function StudioFilm({
  videoSrc = '/videos/architex-film.mp4',
  posterSrc = '/videos/architex-film-poster.jpg',
  title = 'A closer look at residential space',
  caption = 'Short studio film exploring layout flow, daylight and architectural detail (1 min 09 sec).',
}: StudioFilmProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (isPlaying && videoRef.current) {
      videoRef.current.play().catch(() => {
        // Browser may require a direct user click on native controls if autoplay is blocked.
      });
    }
  }, [isPlaying]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <div className="lg:col-span-4 space-y-3">
        <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#736e65]">
          Studio film
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1a1a1a] tracking-[-0.02em] leading-[1.1]">
          {title}
        </h2>
        <p className="text-sm text-[#5c5850] font-light leading-relaxed max-w-[38ch]">
          {caption}
        </p>
      </div>

      <div className="lg:col-span-8">
        <div className="relative overflow-hidden border border-[#dcd8cc] bg-[#141413] aspect-video w-full">
          {!isPlaying ? (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`Play studio film: ${title}`}
              className="group relative block w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D01020] focus-visible:ring-inset"
            >
              <EditorialImage
                src={posterSrc}
                alt="Architectural cutaway view from the ARCHITEX studio film"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <span
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/10 transition-colors duration-300 group-hover:bg-black/30"
                aria-hidden="true"
              />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#f4f1ea]/92 text-[#141413] flex items-center justify-center shadow-[0_12px_32px_rgba(0,0,0,0.32)] transition-transform duration-300 ease-out group-hover:scale-105 group-hover:bg-white">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-1 fill-current" aria-hidden="true" />
                </span>
              </span>
              <span className="absolute bottom-4 left-4 sm:bottom-5 sm:left-6 text-xs font-medium tracking-[0.06em] uppercase text-white/90">
                Play film · 01:09
              </span>
            </button>
          ) : (
            <video
              ref={videoRef}
              controls
              playsInline
              autoPlay
              poster={posterSrc}
              aria-label="ARCHITEX studio presentation film"
              className="w-full h-full object-cover block"
            >
              <source src={videoSrc} type="video/mp4" />
              Your browser does not support embedded video playback.
            </video>
          )}
        </div>
      </div>
    </div>
  );
}
