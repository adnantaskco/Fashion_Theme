"use client";

import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface HeroSlide {
  src: string;
  objectPosition: string;
}

const HERO_SLIDES: HeroSlide[] = [
  { src: "/hero/look-1.jpg", objectPosition: "50% 18%" },
  { src: "/hero/look-4.jpg", objectPosition: "50% 25%" },
  { src: "/hero/look-2.jpg", objectPosition: "50% 15%" },
  { src: "/hero/look-3.jpg", objectPosition: "50% 18%" },
];

interface PanelConfig {
  id: string;
  initialIndex: number;
  intervalMs: number;
  parallaxDepth: number;
  frameClassName: string;
  kenBurnsVariant: "forward" | "reverse";
}

const DESKTOP_PANELS: PanelConfig[] = [
  {
    id: "left-atelier",
    initialIndex: 0,
    intervalMs: 5600,
    parallaxDepth: 10,
    frameClassName: "mt-4 mb-2 rounded-[2px]",
    kenBurnsVariant: "forward",
  },
  {
    id: "center-portal",
    initialIndex: 1,
    intervalMs: 6800,
    parallaxDepth: -14,
    frameClassName: "rounded-t-[150px] rounded-b-[2px] shadow-[0_24px_60px_-24px_rgba(45,25,15,0.28)]",
    kenBurnsVariant: "reverse",
  },
  {
    id: "right-detail",
    initialIndex: 2,
    intervalMs: 6100,
    parallaxDepth: 12,
    frameClassName: "mt-2 mb-5 rounded-[2px]",
    kenBurnsVariant: "forward",
  },
];

export function HeroSection() {
  const [panelIndices, setPanelIndices] = React.useState<number[]>(() =>
    DESKTOP_PANELS.map((panel) => panel.initialIndex)
  );
  const [hoveredPanel, setHoveredPanel] = React.useState<number | null>(null);
  const [pointerOffset, setPointerOffset] = React.useState({ x: 0, y: 0 });
  const [mobilePrimaryIdx, setMobilePrimaryIdx] = React.useState(0);
  const [mobileInsetIdx, setMobileInsetIdx] = React.useState(2);

  React.useEffect(() => {
    const timers = DESKTOP_PANELS.map((panel, panelPos) =>
      setInterval(() => {
        setPanelIndices((prev) => {
          const next = [...prev];
          next[panelPos] = (next[panelPos] + 1) % HERO_SLIDES.length;
          return next;
        });
      }, panel.intervalMs)
    );

    const mobileTimerPrimary = setInterval(() => {
      setMobilePrimaryIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);

    const mobileTimerInset = setInterval(() => {
      setMobileInsetIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4100);

    return () => {
      timers.forEach(clearInterval);
      clearInterval(mobileTimerPrimary);
      clearInterval(mobileTimerInset);
    };
  }, []);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerOffset({ x: normX, y: normY });
  }

  function handlePointerLeave() {
    setHoveredPanel(null);
    setPointerOffset({ x: 0, y: 0 });
  }

  function advancePanel(panelPos: number) {
    setPanelIndices((prev) => {
      const next = [...prev];
      next[panelPos] = (next[panelPos] + 1) % HERO_SLIDES.length;
      return next;
    });
  }

  return (
    <section
      aria-label="Editorial fashion showcase"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#fbf6f1] via-[#f7efe7] to-[#fdfaf7]"
    >
      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(60% 70% at 50% 45%, rgba(184, 58, 20, 0.08) 0%, rgba(255, 255, 255, 0) 75%)",
        }}
      />

      {/* Desktop Asymmetric Kinetic Triptych (Zero text, zero buttons) */}
      <div className="relative mx-auto hidden h-[calc(100svh-148px)] min-h-[540px] max-h-[860px] w-full gap-4 px-4 py-4 md:flex lg:gap-5 lg:py-5">
        {DESKTOP_PANELS.map((panel, panelPos) => {
          const activeSlideIdx = panelIndices[panelPos];
          const isHovered = hoveredPanel === panelPos;
          const isDimmed = hoveredPanel !== null && !isHovered;

          const baseFlex =
            panelPos === 1
              ? isHovered
                ? 1.75
                : hoveredPanel !== null
                  ? 1.1
                  : 1.45
              : isHovered
                ? 1.45
                : hoveredPanel !== null
                  ? 0.85
                  : 0.95;

          const tx = pointerOffset.x * panel.parallaxDepth;
          const ty = pointerOffset.y * (panel.parallaxDepth * 0.5);

          return (
            <div
              key={panel.id}
              onMouseEnter={() => setHoveredPanel(panelPos)}
              onClick={() => advancePanel(panelPos)}
              style={{
                flexGrow: baseFlex,
                transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`,
              }}
              className={cn(
                "group relative min-w-0 basis-0 cursor-pointer overflow-hidden bg-[#efe5dc] transition-[flex-grow,opacity,filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                panel.frameClassName,
                isDimmed ? "opacity-80 saturate-[0.88]" : "opacity-100 saturate-100"
              )}
            >
              {/* Layered cross-fading editorial photographs */}
              {HERO_SLIDES.map((slide, slideIdx) => {
                const isActive = slideIdx === activeSlideIdx;
                return (
                  <div
                    key={`${panel.id}-${slide.src}`}
                    className={cn(
                      "absolute inset-0 transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive
                        ? "z-10 scale-100 opacity-100"
                        : "z-0 scale-[1.04] opacity-0"
                    )}
                  >
                    <div
                      className={cn(
                        "relative h-full w-full will-change-transform",
                        panel.kenBurnsVariant === "forward"
                          ? "animate-ken-burns"
                          : "animate-ken-burns-reverse"
                      )}
                    >
                      <Image
                        src={slide.src}
                        alt=""
                        fill
                        priority={slideIdx === panel.initialIndex}
                        sizes="(max-width: 1024px) 38vw, 45vw"
                        style={{ objectPosition: slide.objectPosition }}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                );
              })}

              {/* Soft inner vignette & specular sheen on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-black/15 via-transparent to-black/5 opacity-60 transition-opacity duration-500 group-hover:opacity-25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:block group-hover:animate-shimmer-sweep"
              />

              {/* Hairline architectural frame border */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 z-30 border border-white/25 transition-colors duration-500 group-hover:border-[#d8b48a]/60",
                  panel.frameClassName.includes("rounded-t-[150px]")
                    ? "rounded-t-[150px] rounded-b-[2px]"
                    : "rounded-[2px]"
                )}
              />
            </div>
          );
        })}
      </div>

      {/* Mobile Kinetic Dual-Plane Lookbook (Zero text, zero buttons) */}
      <div className="relative mx-auto h-[74svh] min-h-[460px] max-h-[680px] w-full overflow-hidden px-4 py-3 md:hidden">
        <div
          onClick={() =>
            setMobilePrimaryIdx((prev) => (prev + 1) % HERO_SLIDES.length)
          }
          className="relative h-full w-full cursor-pointer overflow-hidden rounded-t-[120px] rounded-b-[4px] bg-[#efe5dc] shadow-[0_20px_50px_-20px_rgba(45,25,15,0.25)]"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={`mobile-main-${slide.src}`}
              className={cn(
                "absolute inset-0 transition-all duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                idx === mobilePrimaryIdx
                  ? "z-10 scale-100 opacity-100"
                  : "z-0 scale-105 opacity-0"
              )}
            >
              <div className="relative h-full w-full animate-ken-burns">
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  priority={idx === 0}
                  sizes="100vw"
                  style={{ objectPosition: slide.objectPosition }}
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Floating architectural secondary inset frame */}
        <div
          onClick={() =>
            setMobileInsetIdx((prev) => (prev + 1) % HERO_SLIDES.length)
          }
          className="absolute right-6 bottom-6 z-20 h-40 w-28 cursor-pointer overflow-hidden rounded-[2px] border border-white/70 bg-[#efe5dc] shadow-xl sm:h-48 sm:w-36"
        >
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={`mobile-inset-${slide.src}`}
              className={cn(
                "absolute inset-0 transition-opacity duration-[1100ms] ease-out",
                idx === mobileInsetIdx ? "z-10 opacity-100" : "z-0 opacity-0"
              )}
            >
              <div className="relative h-full w-full animate-ken-burns-reverse">
                <Image
                  src={slide.src}
                  alt=""
                  fill
                  sizes="160px"
                  style={{ objectPosition: slide.objectPosition }}
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
