"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { Button, buttonVariants } from "@/components/ui/button";
import { type FashionProduct, TRENDING_PRODUCTS } from "@/lib/products";
import { cn } from "@/lib/utils";

const FILTER_TABS = [
  "All",
  "Bridal & Festive",
  "Sarees",
  "Menswear",
  "Ready To Ship",
] as const;

type FilterTab = (typeof FILTER_TABS)[number];

interface ProductCarouselProps {
  products?: FashionProduct[];
}

export function ProductCarousel({
  products = TRENDING_PRODUCTS,
}: ProductCarouselProps) {
  const [activeTab, setActiveTab] = React.useState<FilterTab>("All");
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);
  const [scrollProgress, setScrollProgress] = React.useState(0);

  const trackRef = React.useRef<HTMLDivElement>(null);

  const filteredProducts = React.useMemo(() => {
    if (activeTab === "All") return products;
    if (activeTab === "Ready To Ship") {
      return products.filter((item) => item.readyToShip);
    }
    if (activeTab === "Bridal & Festive") {
      return products.filter(
        (item) =>
          item.category === "Lehengas" ||
          item.category === "Kurta Sets" ||
          item.occasion === "Wedding"
      );
    }
    return products.filter((item) => item.category === activeTab);
  }, [activeTab, products]);

  const updateScrollState = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < maxScroll - 4);
    setScrollProgress(maxScroll > 0 ? (el.scrollLeft / maxScroll) * 100 : 100);
  }, []);

  React.useEffect(() => {
    const el = trackRef.current;
    if (el) {
      el.scrollTo({ left: 0 });
    }
    const timer = setTimeout(updateScrollState, 40);
    window.addEventListener("resize", updateScrollState);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [activeTab, updateScrollState]);

  function scrollTrack(direction: "left" | "right") {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.72, 300);
    el.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  }

  return (
    <section
      aria-labelledby="product-carousel-heading"
      className="w-full border-t border-[#efe5dc] bg-white py-12 sm:py-16"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header & Filter Controls */}
        <div className="mb-7 flex flex-col justify-between gap-5 border-b border-[#efe5dc] pb-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#b83a14] uppercase">
              <Sparkles className="size-3.5" />
              <span>The Curated Edit</span>
            </div>
            <h2
              id="product-carousel-heading"
              className="font-serif text-[26px] font-normal tracking-tight text-[#222222] sm:text-[32px]"
            >
              Trending Couture &amp; New Arrivals
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter products"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] sm:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = tab === activeTab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[11.5px] tracking-wide transition-all",
                      isActive
                        ? "bg-[#1e1a17] font-medium text-white"
                        : "bg-[#f6f1eb] text-[#5c5148] hover:bg-[#ebe1d6] hover:text-[#1e1a17]"
                    )}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Carousel Controls + View All */}
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Scroll products left"
                disabled={!canScrollLeft}
                onClick={() => scrollTrack("left")}
                className="size-9 rounded-full border-[#dfd4c8] bg-white text-[#222222] hover:border-[#b83a14] hover:bg-[#fcf3ee] hover:text-[#b83a14] disabled:opacity-35"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                aria-label="Scroll products right"
                disabled={!canScrollRight}
                onClick={() => scrollTrack("right")}
                className="size-9 rounded-full border-[#dfd4c8] bg-white text-[#222222] hover:border-[#b83a14] hover:bg-[#fcf3ee] hover:text-[#b83a14] disabled:opacity-35"
              >
                <ChevronRight className="size-4" />
              </Button>
              <Link
                href="/products"
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "hidden h-9 gap-1 rounded-full px-3.5 text-[11.5px] font-medium tracking-[0.1em] text-[#b83a14] uppercase hover:bg-[#fcf3ee] hover:text-[#9c2e0d] sm:inline-flex"
                )}
              >
                <span>View All</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Horizontal Carousel Track */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              className="w-[76%] shrink-0 snap-start sm:w-[46%] md:w-[31.5%] lg:w-[calc((100%-60px)/4)]"
            />
          ))}
        </div>

        {/* Minimal Carousel Progress Track */}
        <div className="mt-6 flex items-center justify-between gap-6">
          <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#eee5dc]">
            <div
              className="h-full rounded-full bg-[#b83a14] transition-[width] duration-200 ease-out"
              style={{ width: `${Math.max(18, scrollProgress)}%` }}
            />
          </div>
          <span className="shrink-0 font-mono text-[11px] tracking-widest text-[#8c7d71]">
            {filteredProducts.length} PIECES
          </span>
        </div>
      </div>
    </section>
  );
}
