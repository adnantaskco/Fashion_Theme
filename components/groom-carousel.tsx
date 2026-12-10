"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Crown, Pause, Play } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { type FashionProduct, GROOM_PRODUCTS } from "@/lib/products";
import { cn } from "@/lib/utils";

interface GroomCarouselProps {
  products?: FashionProduct[];
}

export function GroomCarousel({
  products = GROOM_PRODUCTS,
}: GroomCarouselProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [withTransition, setWithTransition] = React.useState(true);
  const [isPaused, setIsPaused] = React.useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = React.useState(true);
  const [visibleCards, setVisibleCards] = React.useState(4);

  const slideItems = React.useMemo(
    () => [...products, ...products],
    [products]
  );

  React.useEffect(() => {
    function syncVisibleCount() {
      const w = window.innerWidth;
      if (w >= 1024) setVisibleCards(4);
      else if (w >= 640) setVisibleCards(2);
      else setVisibleCards(1);
    }
    syncVisibleCount();
    window.addEventListener("resize", syncVisibleCount);
    return () => window.removeEventListener("resize", syncVisibleCount);
  }, []);

  const stepNext = React.useCallback(() => {
    if (products.length === 0) return;
    setWithTransition(true);
    setCurrentIndex((prev) =>
      prev >= products.length ? products.length : prev + 1
    );
  }, [products.length]);

  const stepPrev = React.useCallback(() => {
    if (products.length === 0) return;
    if (currentIndex <= 0) {
      setWithTransition(false);
      setCurrentIndex(products.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setWithTransition(true);
          setCurrentIndex(products.length - 1);
        });
      });
      return;
    }
    setWithTransition(true);
    setCurrentIndex((prev) => prev - 1);
  }, [currentIndex, products.length]);

  React.useEffect(() => {
    if (!isAutoPlaying || isPaused || products.length <= 1) return;
    const timer = setInterval(() => {
      stepNext();
    }, 3200);
    return () => clearInterval(timer);
  }, [isAutoPlaying, isPaused, products.length, stepNext]);

  function handleTransitionEnd(e: React.TransitionEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return;
    if (currentIndex >= products.length) {
      setWithTransition(false);
      setCurrentIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setWithTransition(true);
        });
      });
    }
  }

  if (products.length === 0) return null;

  const activeDotIndex = currentIndex % products.length;
  const translatePercent = currentIndex * (100 / visibleCards);

  return (
    <section
      aria-labelledby="groom-carousel-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full border-t border-[#efe5dc] bg-[#fcf8f4] py-12 sm:py-16"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#e8dcd0] pb-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#b83a14] uppercase">
              <Crown className="size-3.5" />
              <span>The Groom&apos;s Atelier</span>
            </div>
            <h2
              id="groom-carousel-heading"
              className="font-serif text-[26px] font-normal tracking-tight text-[#222222] sm:text-[32px]"
            >
              Royal Groom Couture &amp; Sherwanis
            </h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2.5">
            <span className="mr-1 font-mono text-xs tracking-widest text-[#7a6b60]">
              {String(activeDotIndex + 1).padStart(2, "0")}{" "}
              <span className="text-[#c0b0a3]">
                / {String(products.length).padStart(2, "0")}
              </span>
            </span>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label={
                isAutoPlaying ? "Pause auto-carousel" : "Resume auto-carousel"
              }
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className="size-9 rounded-full border-[#dfd4c8] bg-white text-[#222222] hover:border-[#b83a14] hover:bg-[#fcf3ee] hover:text-[#b83a14]"
            >
              {isAutoPlaying ? (
                <Pause className="size-3.5" />
              ) : (
                <Play className="size-3.5 translate-x-px" />
              )}
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous groom outfit"
              onClick={stepPrev}
              className="size-9 rounded-full border-[#dfd4c8] bg-white text-[#222222] hover:border-[#b83a14] hover:bg-[#fcf3ee] hover:text-[#b83a14]"
            >
              <ChevronLeft className="size-4" />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next groom outfit"
              onClick={stepNext}
              className="size-9 rounded-full border-[#dfd4c8] bg-white text-[#222222] hover:border-[#b83a14] hover:bg-[#fcf3ee] hover:text-[#b83a14]"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>

        {/* One-by-One Auto-Sliding Carousel Viewport */}
        <div className="-mx-2.5 overflow-hidden">
          <div
            onTransitionEnd={handleTransitionEnd}
            style={{ transform: `translate3d(-${translatePercent}%, 0, 0)` }}
            className={cn(
              "flex w-full will-change-transform",
              withTransition &&
                "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            )}
          >
            {slideItems.map((product, idx) => (
              <div
                key={`${product.id}-${idx}`}
                className="w-full shrink-0 px-2.5 sm:w-1/2 lg:w-1/4"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* Step Dots Indicator */}
        <div className="mt-7 flex items-center justify-center gap-2">
          {products.map((item, idx) => {
            const isActive = idx === activeDotIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.title}`}
                onClick={() => {
                  setWithTransition(true);
                  setCurrentIndex(idx);
                }}
                className={cn(
                  "h-1.5 cursor-pointer rounded-full transition-all duration-300",
                  isActive
                    ? "w-7 bg-[#b83a14]"
                    : "w-1.5 bg-[#d6c8ba] hover:bg-[#b09d8b]"
                )}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
