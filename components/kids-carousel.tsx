"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  type FashionProduct,
  KIDS_BANNER,
  KIDS_PRODUCTS,
  type KidsBannerData,
} from "@/lib/products";
import { cn } from "@/lib/utils";

interface KidsCarouselProps {
  products?: FashionProduct[];
  banner?: KidsBannerData;
}

export function KidsCarousel({
  products = KIDS_PRODUCTS,
  banner = KIDS_BANNER,
}: KidsCarouselProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [withTransition, setWithTransition] = React.useState(true);
  const [isPaused, setIsPaused] = React.useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = React.useState(true);
  const [visibleCards, setVisibleCards] = React.useState(3);

  const slideItems = React.useMemo(
    () => [...products, ...products],
    [products]
  );

  React.useEffect(() => {
    function syncVisibleCount() {
      const w = window.innerWidth;
      if (w >= 1024) setVisibleCards(3);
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
    }, 3400);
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
      aria-labelledby="kids-carousel-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full border-t border-[#efe5dc] bg-white py-12 sm:py-16"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#efe5dc] pb-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#b83a14] uppercase">
              <Sparkles className="size-3.5" />
              <span>Junior Festive Atelier · Ages 2–14</span>
            </div>
            <h2
              id="kids-carousel-heading"
              className="font-serif text-[26px] font-normal tracking-tight text-[#222222] sm:text-[32px]"
            >
              Kids Couture &amp; Festive Celebrations
            </h2>
          </div>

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
                isAutoPlaying
                  ? "Pause kids auto-carousel"
                  : "Resume kids auto-carousel"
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
              aria-label="Previous kids outfit"
              onClick={stepPrev}
              className="size-9 rounded-full border-[#dfd4c8] bg-white text-[#222222] hover:border-[#b83a14] hover:bg-[#fcf3ee] hover:text-[#b83a14]"
            >
              <ChevronLeft className="size-4" />
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next kids outfit"
              onClick={stepNext}
              className="size-9 rounded-full border-[#dfd4c8] bg-white text-[#222222] hover:border-[#b83a14] hover:bg-[#fcf3ee] hover:text-[#b83a14]"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>

        {/* Split Layout: Campaign Banner (Left) + 3-Card Auto-Carousel (Right) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Campaign Banner */}
          <div className="group relative min-h-[360px] overflow-hidden rounded-2xl bg-[#f5efe8] sm:min-h-[420px] lg:col-span-4 lg:min-h-full">
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              style={{ objectPosition: banner.objectPosition }}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-white sm:p-7">
              <p className="text-[10.5px] font-medium tracking-[0.22em] text-[#f4d1bf] uppercase">
                {banner.eyebrow}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-normal tracking-tight sm:text-3xl">
                {banner.title}
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-white/85 sm:text-[13px]">
                {banner.description}
              </p>

              <Link
                href={banner.ctaHref}
                className={cn(
                  buttonVariants(),
                  "mt-5 h-9 gap-1.5 rounded-full bg-white px-5 text-[11px] font-medium tracking-[0.12em] text-[#1a1a1a] uppercase hover:bg-[#fcf3ee] hover:text-[#b83a14]"
                )}
              >
                <span>{banner.ctaLabel}</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>

          {/* Right 3-Card Auto-Carousel */}
          <div className="flex flex-col justify-between lg:col-span-8">
            <div className="-mx-2.5 overflow-hidden">
              <div
                onTransitionEnd={handleTransitionEnd}
                style={{
                  transform: `translate3d(-${translatePercent}%, 0, 0)`,
                }}
                className={cn(
                  "flex w-full will-change-transform",
                  withTransition &&
                    "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                )}
              >
                {slideItems.map((product, idx) => (
                  <div
                    key={`${product.id}-${idx}`}
                    className="w-full shrink-0 px-2.5 sm:w-1/2 lg:w-1/3"
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>

            {/* Step Dots */}
            <div className="mt-6 flex items-center justify-center gap-2 lg:justify-start">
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
        </div>
      </div>
    </section>
  );
}
