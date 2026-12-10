"use client";

import * as React from "react";
import Link from "next/link";

// function MiniAzaWordmark() {
//   return (
//     <svg
//       viewBox="0 0 112 40"
//       aria-label="Aza"
//       className="h-4 w-auto text-[#b83a14] sm:h-5"
//       fill="none"
//     >
//       <circle cx="17" cy="21" r="10.5" stroke="currentColor" strokeWidth="3.4" />
//       <line
//         x1="27.5"
//         y1="10.5"
//         x2="27.5"
//         y2="32.5"
//         stroke="currentColor"
//         strokeWidth="3.4"
//         strokeLinecap="round"
//       />
//       <path
//         d="M39 11.5H59L39 31.5H59.5"
//         stroke="currentColor"
//         strokeWidth="3.4"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//       <circle cx="81" cy="21" r="10.5" stroke="currentColor" strokeWidth="3.4" />
//       <line
//         x1="91.5"
//         y1="10.5"
//         x2="91.5"
//         y2="32.5"
//         stroke="currentColor"
//         strokeWidth="3.4"
//         strokeLinecap="round"
//       />
//     </svg>
//   );
// }

export function VideoSection() {
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.volume = 0;
    void video.play().catch(() => {});
  }, []);

  function ensurePlaying() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {});
    }
  }

  return (
    <section
      aria-label="Wedding Stories by Rumaisa video"
      className="w-full bg-white py-6 sm:py-10"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="group relative h-[220px] w-full overflow-hidden rounded-[18px] bg-[#1e1814] sm:h-[340px] md:h-[420px] lg:h-[480px]">
          <video
            ref={videoRef}
            src="/videos/wed.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            onPause={ensurePlaying}
            onEnded={() => {
              const video = videoRef.current;
              if (!video) return;
              video.currentTime = 0;
              void video.play().catch(() => {});
            }}
            className="pointer-events-none h-full w-full object-cover"
          />

          {/* Top-Right Wedding Stories by Aza Badge */}
          {/* <Link
            href="/products?occasion=Wedding"
            className="absolute top-3 right-3 z-10 flex items-center gap-2.5 rounded-lg bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-sm transition-transform hover:scale-[1.02] sm:top-5 sm:right-5 sm:gap-3.5 sm:rounded-xl sm:px-4 sm:py-2"
          >
            <div className="flex flex-col items-end leading-none">
              <span className="font-serif text-[16px] tracking-tight text-[#9c7e4e] sm:text-[22px]">
                Wedding
              </span>
              <div className="mt-0.5 flex items-center gap-1 pr-0.5">
                <span className="font-serif text-[9px] italic text-[#8a6d3f] sm:text-[11px]">
                  Stories
                </span>
               
              </div>
            </div>

            <span className="self-center text-[9px] text-[#777777] sm:text-[11px]">
              by
            </span>

            <div className="flex flex-col items-center leading-none">
              <MiniAzaWordmark />
              <span className="mt-0.5 text-[7px] tracking-[0.03em] text-[#777777] sm:text-[8.5px]">
                taskco.oi
              </span>
            </div>
          </Link> */}
        </div>
      </div>
    </section>
  );
}

