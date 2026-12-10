"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SpotlightDesigner {
  name: string;
  image: string;
  href: string;
  objectPosition?: string;
}

const SPOTLIGHT_DESIGNERS: SpotlightDesigner[] = [
  {
    name: "Shahin Mannan",
    image: "/designers/shahin-mannan.jpg",
    href: "/products?designer=Shahin%20Mannan",
    objectPosition: "50% 15%",
  },
  {
    name: "Abraham And Thakore",
    image: "/designers/abraham-thakore.jpg",
    href: "/products?designer=Abraham%20And%20Thakore",
    objectPosition: "50% 12%",
  },
  {
    name: "Seema Gujral",
    image: "/designers/seema-gujral.jpg",
    href: "/products?designer=Seema%20Gujral",
    objectPosition: "50% 15%",
  },
  {
    name: "Charu And Vasundhara",
    image: "/hero/look-2.jpg",
    href: "/products?designer=Charu%20And%20Vasundhara",
    objectPosition: "50% 14%",
  },
  {
    name: "Deepika Arora",
    image: "/designers/deepika-arora.jpg",
    href: "/products?designer=Deepika%20Arora",
    objectPosition: "50% 14%",
  },
  {
    name: "Tarun Tahiliani",
    image: "/hero/look-1.jpg",
    href: "/products?designer=Tarun%20Tahiliani",
    objectPosition: "50% 15%",
  },
  {
    name: "Sabyasachi",
    image: "/categories/cat-saree.jpg",
    href: "/products?designer=Sabyasachi",
    objectPosition: "50% 15%",
  },
  {
    name: "Rohit Bal",
    image: "/categories/cat-menswear.jpg",
    href: "/products?designer=Rohit%20Bal",
    objectPosition: "50% 15%",
  },
];

export function DesignersSpotlight() {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);

  const updateScrollButtons = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  React.useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  function scrollByDirection(direction: "left" | "right") {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.6, 280);
    el.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      aria-labelledby="designers-spotlight-heading"
      className="w-full bg-white py-10 sm:py-14"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <h2
          id="designers-spotlight-heading"
          className="mb-6 font-serif text-[26px] font-normal tracking-tight text-[#222222] sm:text-[30px]"
        >
          Designers In The Spotlight
        </h2>

        <div className="relative">
          {/* Left Circular Navigation Button */}
          {canScrollLeft && (
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous designers"
              onClick={() => scrollByDirection("left")}
              className="absolute top-1/2 left-1 z-20 size-10 -translate-y-1/2 rounded-full border border-neutral-200 bg-white text-[#333333] shadow-md transition-transform hover:scale-105 hover:bg-neutral-50 lg:-left-5"
            >
              <ChevronLeft className="size-5 stroke-[1.6]" />
            </Button>
          )}

          {/* Horizontal Designer Cards Carousel */}
          <div
            ref={trackRef}
            onScroll={updateScrollButtons}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {SPOTLIGHT_DESIGNERS.map((designer) => (
              <Link
                key={designer.name}
                href={designer.href}
                className="group relative block aspect-[3/4] w-[72%] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#f3f3f3] sm:w-[46%] md:w-[31%] lg:w-[calc((100%-64px)/5)]"
              >
                <Image
                  src={designer.image}
                  alt={designer.name}
                  fill
                  sizes="(max-width: 640px) 72vw, (max-width: 768px) 46vw, (max-width: 1024px) 31vw, 20vw"
                  style={{ objectPosition: designer.objectPosition ?? "50% 15%" }}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Bottom subtle scrim for clean serif legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
                />

                <span
                  className={cn(
                    "absolute inset-x-3 bottom-4 text-center font-serif text-[16px] font-normal tracking-wide text-white drop-shadow-sm sm:text-[17px]"
                  )}
                >
                  {designer.name}
                </span>
              </Link>
            ))}
          </div>

          {/* Right Circular Navigation Button */}
          {canScrollRight && (
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next designers"
              onClick={() => scrollByDirection("right")}
              className="absolute top-1/2 right-1 z-20 size-10 -translate-y-1/2 rounded-full border border-neutral-200 bg-white text-[#333333] shadow-md transition-transform hover:scale-105 hover:bg-neutral-50 lg:-right-5"
            >
              <ChevronRight className="size-5 stroke-[1.6]" />
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
