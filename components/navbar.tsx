"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Camera,
  ChevronDown,
  MapPin,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SegmentKey =
  | "WOMEN"
  | "MEN"
  | "KIDS"
  | "JEWELLERY"
  | "ACCESSORIES"
  | "AZA EDITORIALS"
  | "WHAT'S NEXT?";

interface CategoryItem {
  label: string;
  href: string;
  highlight?: boolean;
}

const SEGMENTS: SegmentKey[] = [
  "WOMEN",
  "MEN",
  "KIDS",
  "JEWELLERY",
  "ACCESSORIES",
  "AZA EDITORIALS",
  "WHAT'S NEXT?",
];

const CATEGORIES_BY_SEGMENT: Record<SegmentKey, CategoryItem[]> = {
  WOMEN: [
    { label: "New", href: "/products?segment=Women&filter=new" },
    { label: "Kurta Sets", href: "/products?category=Kurta%20Sets" },
    { label: "Lehengas", href: "/products?category=Lehengas" },
    { label: "Sarees", href: "/products?category=Sarees" },
    { label: "Ready To Ship", href: "/products?filter=ready-to-ship" },
    { label: "Wedding", href: "/products?occasion=Wedding" },
    { label: "Indo-Western", href: "/products?category=Indo-Western" },
    {
      label: "Party State of Mind",
      href: "/products?occasion=Reception%20%26%20Cocktail",
    },
    { label: "Aza Exclusive", href: "/products?segment=Women" },
    { label: "Vacation State of Mind", href: "/products?category=Contemporary" },
    { label: "Designers", href: "/products" },
    { label: "On Sale", href: "/products?filter=on-sale", highlight: true },
  ],
  MEN: [
    { label: "New", href: "/products?segment=Men&filter=new" },
    { label: "Kurtas", href: "/products?segment=Men" },
    { label: "Sherwanis", href: "/products?segment=Men&occasion=Wedding" },
    { label: "Nehru Jackets", href: "/products?segment=Men" },
    {
      label: "Bandhgalas",
      href: "/products?segment=Men&occasion=Reception%20%26%20Cocktail",
    },
    { label: "Ready To Ship", href: "/products?segment=Men&filter=ready-to-ship" },
    { label: "Wedding", href: "/products?segment=Men&occasion=Wedding" },
    { label: "Designers", href: "/products?segment=Men" },
    {
      label: "On Sale",
      href: "/products?segment=Men&filter=on-sale",
      highlight: true,
    },
  ],
  KIDS: [
    { label: "New", href: "/products?segment=Kids&filter=new" },
    { label: "Girls Ethnic", href: "/products?segment=Kids&category=Lehengas" },
    { label: "Boys Ethnic", href: "/products?segment=Kids&category=Menswear" },
    { label: "Lehengas", href: "/products?segment=Kids&category=Lehengas" },
    { label: "Kurta Sets", href: "/products?segment=Kids&category=Kurta%20Sets" },
    { label: "Festive Edit", href: "/products?segment=Kids" },
    {
      label: "On Sale",
      href: "/products?segment=Kids&filter=on-sale",
      highlight: true,
    },
  ],
  JEWELLERY: [
    {
      label: "New",
      href: "/products?segment=Jewellery%20%26%20Accessories&filter=new",
    },
    { label: "Earrings", href: "/products?category=Jewellery%20%26%20Potlis" },
    { label: "Necklaces", href: "/products?category=Jewellery%20%26%20Potlis" },
    {
      label: "Bangles & Bracelets",
      href: "/products?category=Jewellery%20%26%20Potlis",
    },
    {
      label: "Bridal Jewellery",
      href: "/products?category=Jewellery%20%26%20Potlis&occasion=Wedding",
    },
    {
      label: "Fine Jewellery",
      href: "/products?category=Jewellery%20%26%20Potlis",
    },
    {
      label: "On Sale",
      href: "/products?category=Jewellery%20%26%20Potlis&filter=on-sale",
      highlight: true,
    },
  ],
  ACCESSORIES: [
    {
      label: "New",
      href: "/products?segment=Jewellery%20%26%20Accessories&filter=new",
    },
    {
      label: "Potlis & Clutches",
      href: "/products?category=Jewellery%20%26%20Potlis",
    },
    { label: "Handbags", href: "/products?category=Jewellery%20%26%20Potlis" },
    { label: "Footwear", href: "/products?segment=Jewellery%20%26%20Accessories" },
    {
      label: "Stoles & Scarves",
      href: "/products?segment=Jewellery%20%26%20Accessories",
    },
    { label: "Belts", href: "/products?segment=Jewellery%20%26%20Accessories" },
    {
      label: "On Sale",
      href: "/products?segment=Jewellery%20%26%20Accessories&filter=on-sale",
      highlight: true,
    },
  ],
  "AZA EDITORIALS": [
    { label: "Cover Stories", href: "/products?filter=new" },
    { label: "Bridal Guide", href: "/products?occasion=Wedding" },
    { label: "Designer Spotlights", href: "/products" },
    { label: "Trend Reports", href: "/products?category=Contemporary" },
    { label: "Celebrity Style", href: "/products?category=Indo-Western" },
  ],
  "WHAT'S NEXT?": [
    { label: "Upcoming Trunk Shows", href: "/products?filter=new" },
    { label: "New Season Previews", href: "/products?filter=new" },
    { label: "Designer Launches", href: "/products" },
    { label: "Aza Exclusive Drops", href: "/products" },
  ],
};

const CURRENCIES = [
  { code: "USD", symbol: "$" },
  { code: "INR", symbol: "₹" },
  { code: "GBP", symbol: "£" },
  { code: "EUR", symbol: "€" },
  { code: "AED", symbol: "د.إ" },
];

function RumaisaLogo() {
  return (
    <svg
      viewBox="0 0 176 40"
      aria-label="Rumaisa"
      className="h-7 w-auto text-[#b83a14]"
      fill="none"
    >
      {/* 'r' */}
      <path
        d="M12 31V15M12 20.5C12 16.5 15.5 14.5 20.5 14.8"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 'u' */}
      <path
        d="M29.5 15V24.5C29.5 28.8 33 31.2 37.5 31.2C42 31.2 45.5 28.8 45.5 24.5V15M45.5 25V31"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 'm' */}
      <path
        d="M55.5 31V19.2C55.5 15.8 58.8 14.2 62 14.2C65.2 14.2 68 16.2 68 19.6V31M68 19.6C68 16.2 71 14.2 74.5 14.2C78 14.2 81 16.2 81 19.6V31"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* First 'a' */}
      <circle cx="97.5" cy="23" r="8.2" stroke="currentColor" strokeWidth="2.8" />
      <line
        x1="105.7"
        y1="14.8"
        x2="105.7"
        y2="31.2"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* 'i' with diamond accent */}
      <line
        x1="116"
        y1="15.2"
        x2="116"
        y2="31.2"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path d="M116 6.2L118.4 9L116 11.8L113.6 9L116 6.2Z" fill="currentColor" />
      {/* 's' */}
      <path
        d="M137.5 17C136 14.8 133.2 14.2 130.2 14.6C126.8 15.1 125.2 17.4 126.2 19.6C127.2 21.8 131 22.2 134 23.1C137.4 24.1 139 26.3 137.5 28.8C136 31 132.6 31.6 129.4 31C127 30.6 125.5 29.5 124.8 28.2"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Second 'a' */}
      <circle cx="154.5" cy="23" r="8.2" stroke="currentColor" strokeWidth="2.8" />
      <line
        x1="162.7"
        y1="14.8"
        x2="162.7"
        y2="31.2"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
  const router = useRouter();
  const { totalItems, openCart } = useCart();
  const [activeSegment, setActiveSegment] = React.useState<SegmentKey>("WOMEN");
  const [selectedCurrency, setSelectedCurrency] = React.useState(CURRENCIES[0]);
  const [currencyMenuOpen, setCurrencyMenuOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [imageSearchNotice, setImageSearchNotice] = React.useState(false);

  const currencyRef = React.useRef<HTMLDivElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        currencyRef.current &&
        !currencyRef.current.contains(event.target as Node)
      ) {
        setCurrencyMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const categories = CATEGORIES_BY_SEGMENT[activeSegment];

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    router.push(
      trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products"
    );
  }

  function handleImageSearchClick() {
    fileInputRef.current?.click();
  }

  function handleImageSelected(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      setImageSearchNotice(true);
      setTimeout(() => setImageSearchNotice(false), 3000);
      e.target.value = "";
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      {/* Row 1: Top Utility / Segment Bar */}
      <div className="w-full bg-[#fcf3ee]">
        <div className="container mx-auto flex h-9 items-center justify-between px-4 lg:px-8">
          <nav
            aria-label="Primary segments"
            className="flex h-full items-center gap-5 overflow-x-auto [scrollbar-width:none] sm:gap-7 [&::-webkit-scrollbar]:hidden"
          >
            {SEGMENTS.map((segment) => {
              const isActive = segment === activeSegment;
              return (
                <button
                  key={segment}
                  type="button"
                  onClick={() => setActiveSegment(segment)}
                  className={cn(
                    "relative flex h-full shrink-0 cursor-pointer items-center text-[11px] tracking-[0.04em] uppercase transition-colors",
                    isActive
                      ? "font-medium text-[#111111]"
                      : "font-normal text-[#4a4a4a] hover:text-[#111111]"
                  )}
                >
                  {segment}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#111111]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <p className="hidden shrink-0 items-center gap-1 text-[11.5px] text-[#3a3a3a] xl:flex">
            <span>For styling assistance &amp; customizations, WhatsApp us at</span>
            <a
              href="https://wa.me/918291990059"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#1a1a1a] underline underline-offset-2 transition-colors hover:text-[#b83a14]"
            >
              +91-8291990059
            </a>
          </p>
        </div>
      </div>

      {/* Row 2: Main Header Row */}
      <div className="w-full bg-white">
        <div className="container mx-auto flex h-16 items-center justify-between gap-3 px-4 lg:h-[68px] lg:gap-6 lg:px-8">
          {/* Left: Mobile Menu Trigger + Logo + Currency */}
          <div className="flex items-center gap-2 sm:gap-5">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="text-[#222222] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </Button>

            <Link
              href="/"
              className="inline-flex shrink-0 items-center"
              aria-label="Rumaisa Home"
            >
              <RumaisaLogo />
            </Link>

            <div className="relative" ref={currencyRef}>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-haspopup="listbox"
                aria-expanded={currencyMenuOpen}
                onClick={() => setCurrencyMenuOpen((prev) => !prev)}
                className="h-8 gap-1 px-2 text-[12.5px] font-medium text-[#222222] hover:bg-[#f6f6f6]"
              >
                <span>
                  {selectedCurrency.code} ({selectedCurrency.symbol})
                </span>
                <ChevronDown className="size-3.5 text-[#555555]" />
              </Button>

              {currencyMenuOpen && (
                <ul
                  role="listbox"
                  aria-label="Select currency"
                  className="absolute left-0 top-full z-50 mt-1 w-32 rounded-sm border border-[#e5e5e5] bg-white py-1 shadow-md"
                >
                  {CURRENCIES.map((currency) => (
                    <li key={currency.code}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={currency.code === selectedCurrency.code}
                        onClick={() => {
                          setSelectedCurrency(currency);
                          setCurrencyMenuOpen(false);
                        }}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between px-3 py-1.5 text-left text-[12px] transition-colors hover:bg-[#fcf3ee]",
                          currency.code === selectedCurrency.code
                            ? "font-semibold text-[#b83a14]"
                            : "text-[#333333]"
                        )}
                      >
                        <span>{currency.code}</span>
                        <span>({currency.symbol})</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Center: Search Bar + Image Search */}
          <form
            onSubmit={handleSearchSubmit}
            className="relative hidden max-w-[540px] flex-1 items-center rounded-[2px] bg-[#f6f6f6] px-3.5 py-2 md:flex"
          >
            <Search
              aria-hidden="true"
              className="size-4 shrink-0 text-[#555555]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products, brands and more"
              aria-label="Search for products, brands and more"
              className="w-full bg-transparent px-2.5 text-[12.5px] text-[#222222] placeholder:text-[#757575] focus:outline-none"
            />
            <span
              aria-hidden="true"
              className="mx-2 h-5 w-px shrink-0 bg-[#dcdcdc]"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageSelected}
              className="hidden"
              aria-hidden="true"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleImageSearchClick}
              className="h-6 shrink-0 gap-1.5 px-1.5 text-[12px] font-normal text-[#333333] hover:bg-transparent hover:text-[#b83a14]"
            >
              <Camera className="size-4 stroke-[1.6]" />
              <span>Image Search</span>
            </Button>

            {imageSearchNotice && (
              <div className="absolute right-0 top-full mt-1.5 rounded-sm border border-[#e5e5e5] bg-white px-3 py-1.5 text-[11.5px] text-[#333333] shadow-sm">
                Image selected for visual search.
              </div>
            )}
          </form>

          {/* Right: Store Locator, Account, Bag */}
          <div className="flex items-center gap-1 sm:gap-2.5">
            <Link
              href="/stores"
              className="hidden items-center gap-1.5 px-2 py-1 text-[12.5px] font-normal whitespace-nowrap text-[#222222] transition-colors hover:text-[#b83a14] sm:inline-flex"
            >
              <MapPin className="size-4 stroke-[1.6]" />
              <span>Find a store</span>
            </Link>

            <Link
              href="/profile"
              aria-label="Account & Sign In"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "text-[#222222] hover:bg-[#f6f6f6] hover:text-[#b83a14]"
              )}
            >
              <User className="size-[19px] stroke-[1.5]" />
            </Link>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`Shopping Bag (${totalItems} items)`}
              onClick={openCart}
              className="relative text-[#222222] hover:bg-[#f6f6f6] hover:text-[#b83a14]"
            >
              <ShoppingBag className="size-[19px] stroke-[1.5]" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 inline-flex size-4 items-center justify-center rounded-full bg-[#b83a14] text-[10px] font-semibold text-white">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="border-t border-[#f2f2f2] px-4 py-2 md:hidden">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center rounded-[2px] bg-[#f6f6f6] px-3 py-1.5"
          >
            <Search className="size-4 shrink-0 text-[#555555]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products, brands and more"
              aria-label="Search for products, brands and more"
              className="w-full bg-transparent px-2 text-[12.5px] text-[#222222] placeholder:text-[#757575] focus:outline-none"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label="Image Search"
              onClick={handleImageSearchClick}
              className="text-[#333333] hover:bg-transparent hover:text-[#b83a14]"
            >
              <Camera className="size-4 stroke-[1.6]" />
            </Button>
          </form>
        </div>
      </div>

      {/* Row 3: Desktop Category Navigation Bar */}
      <nav
        aria-label="Category navigation"
        className="hidden w-full border-b border-[#efefef] bg-white lg:block"
      >
        <div className="container mx-auto flex h-11 items-center justify-center gap-5 px-4 xl:gap-7 xl:px-8">
          {categories.map((category) => (
            <Link
              key={category.label}
              href={category.href}
              className={cn(
                "shrink-0 text-[12.5px] font-normal whitespace-nowrap transition-colors",
                category.highlight
                  ? "font-medium text-[#c23a18] hover:text-[#9c2b0f]"
                  : "text-[#222222] hover:text-[#b83a14]"
              )}
            >
              {category.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-b border-[#efefef] bg-white px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            {categories.map((category) => (
              <Link
                key={category.label}
                href={category.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "rounded-sm px-2 py-2 text-[13px] transition-colors hover:bg-[#fcf3ee]",
                  category.highlight
                    ? "font-medium text-[#c23a18]"
                    : "text-[#222222]"
                )}
              >
                {category.label}
              </Link>
            ))}
            <Link
              href="/stores"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 flex items-center gap-2 border-t border-[#f2f2f2] px-2 pt-3 pb-1 text-[13px] text-[#222222]"
            >
              <MapPin className="size-4 stroke-[1.6]" />
              <span>Find a store</span>
            </Link>
            <Link
              href="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-2 py-2 text-[13px] text-[#222222]"
            >
              <User className="size-4 stroke-[1.6]" />
              <span>Profile &amp; Sign In</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
