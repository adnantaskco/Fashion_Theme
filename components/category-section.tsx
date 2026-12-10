"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CategoryEntry {
  index: string;
  title: string;
  craftNote: string;
  itemCount: string;
  href: string;
  primaryImage: string;
  primaryPosition: string;
  secondaryImage: string;
  secondaryPosition: string;
  accentLabel: string;
}

const CATEGORIES: CategoryEntry[] = [
  {
    index: "01",
    title: "Lehengas",
    craftNote: "Hand-embroidered raw silk & sunlit organza",
    itemCount: "1,420+ Styles",
    href: "/products?category=Lehengas",
    primaryImage: "/hero/look-1.jpg",
    primaryPosition: "50% 18%",
    secondaryImage: "/categories/cat-jewellery.jpg",
    secondaryPosition: "50% 45%",
    accentLabel: "Bridal & Heritage Couture",
  },
  {
    index: "02",
    title: "Sarees",
    craftNote: "Banarasi Kanjivaram weaves & fluid drapes",
    itemCount: "1,180+ Styles",
    href: "/products?category=Sarees",
    primaryImage: "/categories/cat-saree.jpg",
    primaryPosition: "50% 18%",
    secondaryImage: "/hero/look-2.jpg",
    secondaryPosition: "50% 25%",
    accentLabel: "Handloom & Cocktail Drapes",
  },
  {
    index: "03",
    title: "Kurta Sets",
    craftNote: "Zardozi velvet, chanderi & festive silhouettes",
    itemCount: "2,150+ Styles",
    href: "/products?category=Kurta%20Sets",
    primaryImage: "/hero/look-3.jpg",
    primaryPosition: "50% 18%",
    secondaryImage: "/hero/look-1.jpg",
    secondaryPosition: "50% 35%",
    accentLabel: "Festive & Intimate Gatherings",
  },
  {
    index: "04",
    title: "Indo-Western",
    craftNote: "Sculpted saree gowns & architectural capes",
    itemCount: "940+ Styles",
    href: "/products?category=Indo-Western",
    primaryImage: "/hero/look-2.jpg",
    primaryPosition: "50% 15%",
    secondaryImage: "/hero/look-4.jpg",
    secondaryPosition: "35% 25%",
    accentLabel: "Contemporary Red Carpet",
  },
  {
    index: "05",
    title: "Menswear",
    craftNote: "Tailored ivory sherwanis & bandhgala edits",
    itemCount: "760+ Styles",
    href: "/products?category=Menswear",
    primaryImage: "/categories/cat-menswear.jpg",
    primaryPosition: "50% 16%",
    secondaryImage: "/categories/cat-menswear-detail.jpg",
    secondaryPosition: "50% 18%",
    accentLabel: "Groom & Trousseau Tailoring",
  },
  {
    index: "06",
    title: "Jewellery & Potlis",
    craftNote: "Uncut polki kundan & pearl-tasseled clutches",
    itemCount: "890+ Styles",
    href: "/products?category=Jewellery%20%26%20Potlis",
    primaryImage: "/categories/cat-jewellery.jpg",
    primaryPosition: "50% 30%",
    secondaryImage: "/categories/cat-saree.jpg",
    secondaryPosition: "50% 20%",
    accentLabel: "Heirloom Accents",
  },
];

export function CategorySection() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const [parallax, setParallax] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CATEGORIES.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeCategory = CATEGORIES[activeIdx];

  function handleStagePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x, y });
  }

  function handleStagePointerLeave() {
    setParallax({ x: 0, y: 0 });
  }

  return (
    <section
      aria-labelledby="category-section-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full border-t border-[#efe5dc] bg-gradient-to-b from-[#fdfaf7] via-white to-[#fcf6f0]"
    >
      <div className="container mx-auto px-4 py-14 sm:py-20 lg:px-8">
        {/* Architectural Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#eadfd5] pb-6 sm:flex-row sm:items-end lg:mb-12">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#b83a14] uppercase">
              <Sparkles className="size-3.5" />
              <span>Curated Atelier Index</span>
            </div>
            <h2
              id="category-section-heading"
              className="text-2xl font-light tracking-tight text-[#1a1a1a] sm:text-4xl"
            >
              Shop by Silhouette
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden text-xs tracking-[0.14em] text-[#7a6b60] uppercase sm:inline">
              {activeCategory.accentLabel}
            </span>
            <span className="font-mono text-sm tracking-widest text-[#1a1a1a]">
              {activeCategory.index}{" "}
              <span className="text-[#b8a99d]">/ 0{CATEGORIES.length}</span>
            </span>
          </div>
        </div>

        {/* Mobile Quick Selector Strip */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden">
          {CATEGORIES.map((category, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={category.index}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs tracking-wide transition-all",
                  isActive
                    ? "border-[#b83a14] bg-[#b83a14] font-medium text-white"
                    : "border-[#e4d8cd] bg-white text-[#333333] hover:border-[#b83a14]/50"
                )}
              >
                <span className="mr-1.5 font-mono opacity-75">
                  {category.index}
                </span>
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Split Stage: Interactive Index (Left) + Dual-Plane Kinetic Stage (Right) */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Numbered Couture Index */}
          <div className="order-2 flex flex-col lg:order-1 lg:col-span-6">
            {CATEGORIES.map((category, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={category.index}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "group relative flex cursor-pointer items-center justify-between border-b border-[#ece2d8] py-4 transition-colors duration-300 sm:py-5",
                    isActive ? "border-[#b83a14]/50" : "hover:border-[#cbb8a7]"
                  )}
                >
                  {/* Animated left accent bar */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute bottom-0 left-0 h-[2px] bg-[#b83a14] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive ? "w-full opacity-100" : "w-0 opacity-0"
                    )}
                  />

                  <div
                    className={cn(
                      "flex items-baseline gap-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-6",
                      isActive ? "translate-x-2 sm:translate-x-3" : "translate-x-0"
                    )}
                  >
                    <span
                      className={cn(
                        "font-mono text-xs tracking-widest transition-colors duration-300 sm:text-sm",
                        isActive
                          ? "font-semibold text-[#b83a14]"
                          : "text-[#9c8c7f] group-hover:text-[#4a4a4a]"
                      )}
                    >
                      {category.index}
                    </span>

                    <div>
                      <h3
                        className={cn(
                          "text-xl font-light tracking-tight transition-colors duration-300 sm:text-3xl",
                          isActive
                            ? "text-[#b83a14]"
                            : "text-[#1e1e1e] group-hover:text-[#111111]"
                        )}
                      >
                        {category.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-0.5 text-xs transition-colors duration-300 sm:text-[13px]",
                          isActive ? "text-[#4e433b]" : "text-[#85786e]"
                        )}
                      >
                        {category.craftNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 sm:gap-5">
                    <span
                      className={cn(
                        "hidden rounded-full px-3 py-1 text-[11px] tracking-wide transition-all duration-300 sm:inline-block",
                        isActive
                          ? "bg-[#fcf3ee] font-medium text-[#b83a14]"
                          : "bg-transparent text-[#8c7e73]"
                      )}
                    >
                      {category.itemCount}
                    </span>

                    <Link
                      href={category.href}
                      aria-label={`Explore ${category.title}`}
                      onClick={(e) => e.stopPropagation()}
                      className={cn(
                        "inline-flex size-9 items-center justify-center rounded-full border transition-all duration-300 sm:size-10",
                        isActive
                          ? "rotate-0 border-[#b83a14] bg-[#b83a14] text-white shadow-sm"
                          : "rotate-45 border-[#e2d6ca] bg-white text-[#555555] group-hover:rotate-0 group-hover:border-[#1a1a1a] group-hover:text-[#1a1a1a]"
                      )}
                    >
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Dual-Plane Sculpted Visual Stage */}
          <div
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
            className="order-1 relative mx-auto flex w-full max-w-[640px] items-center justify-center py-4 lg:order-2 lg:col-span-6 lg:max-w-none"
          >
            {/* Ambient warm halo behind stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-[#f5e6d8]/60 blur-3xl"
            />

            {/* Primary Arched Editorial Frame */}
            <div
              style={{
                transform: `translate3d(${(parallax.x * -10).toFixed(1)}px, ${(parallax.y * -8).toFixed(1)}px, 0)`,
              }}
              className="relative aspect-[3/4] w-[82%] overflow-hidden rounded-t-[180px] rounded-b-[4px] bg-[#efe5dc] shadow-[0_30px_70px_-25px_rgba(45,25,15,0.28)] transition-transform duration-500 ease-out sm:w-[74%]"
            >
              {CATEGORIES.map((category, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={`primary-${category.index}`}
                    className={cn(
                      "absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive
                        ? "z-10 scale-100 opacity-100"
                        : "z-0 scale-[1.06] opacity-0"
                    )}
                  >
                    <Image
                      src={category.primaryImage}
                      alt={category.title}
                      fill
                      sizes="(max-width: 1024px) 80vw, 38vw"
                      style={{ objectPosition: category.primaryPosition }}
                      className="object-cover"
                    />
                  </div>
                );
              })}

              {/* Bottom editorial scrim & action */}
              <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 pt-20 text-white sm:p-7">
                <div>
                  <p className="text-[10px] font-medium tracking-[0.2em] text-[#f5d5c6] uppercase">
                    {activeCategory.accentLabel}
                  </p>
                  <p className="mt-1 text-xl font-light tracking-tight sm:text-2xl">
                    {activeCategory.title}
                  </p>
                </div>

                <Link
                  href={activeCategory.href}
                  className={cn(
                    buttonVariants(),
                    "h-9 rounded-[2px] bg-white px-4 text-[11px] font-medium tracking-[0.14em] text-[#1a1a1a] uppercase hover:bg-[#fcf3ee] hover:text-[#b83a14]"
                  )}
                >
                  Explore
                </Link>
              </div>
            </div>

            {/* Secondary Floating Detail Frame (Opposite Parallax Depth) */}
            <div
              style={{
                transform: `translate3d(${(parallax.x * 14).toFixed(1)}px, ${(parallax.y * 10).toFixed(1)}px, 0)`,
              }}
              className="absolute -bottom-2 left-2 z-30 aspect-[3/4] w-[34%] overflow-hidden rounded-[2px] border-[5px] border-white bg-[#efe5dc] shadow-[0_20px_45px_-12px_rgba(30,15,5,0.3)] transition-transform duration-500 ease-out sm:left-4 sm:w-[30%]"
            >
              {CATEGORIES.map((category, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={`secondary-${category.index}`}
                    className={cn(
                      "absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive
                        ? "z-10 scale-100 opacity-100"
                        : "z-0 scale-105 opacity-0"
                    )}
                  >
                    <Image
                      src={category.secondaryImage}
                      alt={`${category.title} pairing`}
                      fill
                      sizes="(max-width: 1024px) 34vw, 18vw"
                      style={{ objectPosition: category.secondaryPosition }}
                      className="object-cover"
                    />
                  </div>
                );
              })}
            </div>

           
          </div>
        </div>
      </div>
    </section>
  );
}
