"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter, useSearchParams, type ReadonlyURLSearchParams } from "next/navigation";
import {
  Check,
  ChevronDown,
  LayoutGrid,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";

import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import {
  ALL_CATEGORIES,
  ALL_OCCASIONS,
  ALL_SEGMENTS,
  type FashionProduct,
  type ProductCategory,
  type ProductOccasion,
  type ProductSegment,
} from "@/lib/products";
import { cn } from "@/lib/utils";

type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "newest"
  | "discount";

const PRICE_PRESETS = [
  { label: "Under $500", min: 0, max: 500 },
  { label: "$500 – $1,200", min: 500, max: 1200 },
  { label: "$1,200 – $2,000", min: 1200, max: 2000 },
  { label: "$2,000+", min: 2000, max: 3000 },
] as const;

interface FilterGroupProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function FilterGroup({
  title,
  defaultOpen = true,
  children,
}: FilterGroupProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className="border-b border-[#ece2d8] py-4">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between text-left"
      >
        <span className="text-[11.5px] font-semibold tracking-[0.14em] text-[#1a1a1a] uppercase">
          {title}
        </span>
        <ChevronDown
          className={cn(
            "size-4 text-[#7a6b60] transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      {open && <div className="mt-3.5">{children}</div>}
    </div>
  );
}

function toggleArrayItem<T>(list: T[], value: T): T[] {
  return list.includes(value)
    ? list.filter((item) => item !== value)
    : [...list, value];
}

interface ProductsCatalogProps {
  products: FashionProduct[];
}

export function ProductsCatalog({ products }: ProductsCatalogProps) {
  const searchParams = useSearchParams();
  return (
    <ProductsCatalogInner
      key={searchParams.toString()}
      products={products}
      searchParams={searchParams}
    />
  );
}

function ProductsCatalogInner({
  products,
  searchParams,
}: {
  products: FashionProduct[];
  searchParams: ReadonlyURLSearchParams;
}) {
  const router = useRouter();

  const maxCatalogPrice = React.useMemo(
    () => Math.max(...products.map((p) => p.price), 2500),
    [products]
  );

  const allDesigners = React.useMemo(
    () => Array.from(new Set(products.map((p) => p.designer))).sort(),
    [products]
  );

  const allSizes = React.useMemo(() => {
    const order = [
      "XS",
      "S",
      "M",
      "L",
      "XL",
      "38",
      "40",
      "42",
      "44",
      "2-3Y",
      "4-5Y",
      "6-7Y",
      "8-9Y",
      "10-12Y",
      "Free Size",
      "Custom",
    ];
    const present = new Set(products.flatMap((p) => p.sizes));
    return order.filter((s) => present.has(s));
  }, [products]);

  const allColors = React.useMemo(() => {
    const map = new Map<string, string>();
    for (const p of products) {
      for (const c of p.colors) {
        if (!map.has(c.name)) {
          map.set(c.name, c.hex);
        }
      }
    }
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [products]);

  const [selectedSegments, setSelectedSegments] = React.useState<
    ProductSegment[]
  >(() => {
    const param = searchParams.get("segment");
    return param && ALL_SEGMENTS.includes(param as ProductSegment)
      ? [param as ProductSegment]
      : [];
  });
  const [selectedCategories, setSelectedCategories] = React.useState<
    ProductCategory[]
  >(() => {
    const param = searchParams.get("category");
    return param && ALL_CATEGORIES.includes(param as ProductCategory)
      ? [param as ProductCategory]
      : [];
  });
  const [selectedDesigners, setSelectedDesigners] = React.useState<string[]>(
    () => {
      const param = searchParams.get("designer");
      return param ? [param] : [];
    }
  );
  const [selectedOccasions, setSelectedOccasions] = React.useState<
    ProductOccasion[]
  >(() => {
    const param = searchParams.get("occasion");
    return param && ALL_OCCASIONS.includes(param as ProductOccasion)
      ? [param as ProductOccasion]
      : [];
  });
  const [selectedSizes, setSelectedSizes] = React.useState<string[]>([]);
  const [selectedColors, setSelectedColors] = React.useState<string[]>([]);
  const [minPrice, setMinPrice] = React.useState(0);
  const [maxPrice, setMaxPrice] = React.useState(maxCatalogPrice);
  const [onlyReadyToShip, setOnlyReadyToShip] = React.useState(
    () => searchParams.get("filter") === "ready-to-ship"
  );
  const [onlyOnSale, setOnlyOnSale] = React.useState(
    () => searchParams.get("filter") === "on-sale"
  );
  const [onlyNew, setOnlyNew] = React.useState(
    () => searchParams.get("filter") === "new"
  );
  const [searchQuery, setSearchQuery] = React.useState(
    () => searchParams.get("q") ?? ""
  );
  const [designerQuery, setDesignerQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortOption>("featured");
  const [gridCols, setGridCols] = React.useState<3 | 4>(3);
  const [mobileFilterOpen, setMobileFilterOpen] = React.useState(false);

  function clearAllFilters() {
    setSelectedSegments([]);
    setSelectedCategories([]);
    setSelectedDesigners([]);
    setSelectedOccasions([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setMinPrice(0);
    setMaxPrice(maxCatalogPrice);
    setOnlyReadyToShip(false);
    setOnlyOnSale(false);
    setOnlyNew(false);
    setSearchQuery("");
    setDesignerQuery("");
    router.replace("/products", { scroll: false });
  }

  const filteredProducts = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((item) => {
      if (
        selectedSegments.length > 0 &&
        !selectedSegments.includes(item.segment)
      ) {
        return false;
      }
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(item.category)
      ) {
        return false;
      }
      if (
        selectedDesigners.length > 0 &&
        !selectedDesigners.includes(item.designer)
      ) {
        return false;
      }
      if (
        selectedOccasions.length > 0 &&
        (!item.occasion || !selectedOccasions.includes(item.occasion))
      ) {
        return false;
      }
      if (
        selectedSizes.length > 0 &&
        !item.sizes.some((s) => selectedSizes.includes(s))
      ) {
        return false;
      }
      if (
        selectedColors.length > 0 &&
        !item.colors.some((c) => selectedColors.includes(c.name))
      ) {
        return false;
      }
      if (item.price < minPrice || item.price > maxPrice) {
        return false;
      }
      if (onlyReadyToShip && !item.readyToShip) {
        return false;
      }
      if (
        onlyOnSale &&
        (!item.originalPrice || item.originalPrice <= item.price)
      ) {
        return false;
      }
      if (onlyNew && !item.isNew) {
        return false;
      }
      if (q) {
        const haystack = [
          item.title,
          item.designer,
          item.category,
          item.segment,
          item.occasion ?? "",
          item.badge ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    } else if (sortBy === "discount") {
      sorted.sort((a, b) => {
        const discA = a.originalPrice ? a.originalPrice - a.price : 0;
        const discB = b.originalPrice ? b.originalPrice - b.price : 0;
        return discB - discA;
      });
    }
    return sorted;
  }, [
    products,
    selectedSegments,
    selectedCategories,
    selectedDesigners,
    selectedOccasions,
    selectedSizes,
    selectedColors,
    minPrice,
    maxPrice,
    onlyReadyToShip,
    onlyOnSale,
    onlyNew,
    searchQuery,
    sortBy,
  ]);

  const activeFilterChips = React.useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];

    selectedSegments.forEach((seg) =>
      chips.push({
        key: `seg-${seg}`,
        label: seg,
        onRemove: () => setSelectedSegments((p) => p.filter((x) => x !== seg)),
      })
    );
    selectedCategories.forEach((cat) =>
      chips.push({
        key: `cat-${cat}`,
        label: cat,
        onRemove: () =>
          setSelectedCategories((p) => p.filter((x) => x !== cat)),
      })
    );
    selectedDesigners.forEach((des) =>
      chips.push({
        key: `des-${des}`,
        label: des,
        onRemove: () =>
          setSelectedDesigners((p) => p.filter((x) => x !== des)),
      })
    );
    selectedOccasions.forEach((occ) =>
      chips.push({
        key: `occ-${occ}`,
        label: occ,
        onRemove: () =>
          setSelectedOccasions((p) => p.filter((x) => x !== occ)),
      })
    );
    selectedSizes.forEach((sz) =>
      chips.push({
        key: `size-${sz}`,
        label: `Size: ${sz}`,
        onRemove: () => setSelectedSizes((p) => p.filter((x) => x !== sz)),
      })
    );
    selectedColors.forEach((col) =>
      chips.push({
        key: `col-${col}`,
        label: col,
        onRemove: () => setSelectedColors((p) => p.filter((x) => x !== col)),
      })
    );
    if (minPrice > 0 || maxPrice < maxCatalogPrice) {
      chips.push({
        key: "price-range",
        label: `$${minPrice.toLocaleString()} – $${maxPrice.toLocaleString()}`,
        onRemove: () => {
          setMinPrice(0);
          setMaxPrice(maxCatalogPrice);
        },
      });
    }
    if (onlyReadyToShip) {
      chips.push({
        key: "ready",
        label: "Ready To Ship",
        onRemove: () => setOnlyReadyToShip(false),
      });
    }
    if (onlyOnSale) {
      chips.push({
        key: "sale",
        label: "On Sale",
        onRemove: () => setOnlyOnSale(false),
      });
    }
    if (onlyNew) {
      chips.push({
        key: "new",
        label: "New Arrivals",
        onRemove: () => setOnlyNew(false),
      });
    }
    if (searchQuery.trim()) {
      chips.push({
        key: "query",
        label: `"${searchQuery.trim()}"`,
        onRemove: () => setSearchQuery(""),
      });
    }
    return chips;
  }, [
    selectedSegments,
    selectedCategories,
    selectedDesigners,
    selectedOccasions,
    selectedSizes,
    selectedColors,
    minPrice,
    maxPrice,
    maxCatalogPrice,
    onlyReadyToShip,
    onlyOnSale,
    onlyNew,
    searchQuery,
  ]);

  const pageHeading = React.useMemo(() => {
    if (selectedDesigners.length === 1) return selectedDesigners[0];
    if (selectedCategories.length === 1) return selectedCategories[0];
    if (selectedOccasions.length === 1) return `${selectedOccasions[0]} Edit`;
    if (selectedSegments.length === 1) return `${selectedSegments[0]} Couture`;
    if (onlyOnSale) return "Designer Archive Sale";
    if (onlyReadyToShip) return "Ready To Ship";
    if (onlyNew) return "New Arrivals";
    return "All Couture Collections";
  }, [
    selectedDesigners,
    selectedCategories,
    selectedOccasions,
    selectedSegments,
    onlyOnSale,
    onlyReadyToShip,
    onlyNew,
  ]);

  const visibleDesigners = React.useMemo(() => {
    const dq = designerQuery.trim().toLowerCase();
    if (!dq) return allDesigners;
    return allDesigners.filter((d) => d.toLowerCase().includes(dq));
  }, [allDesigners, designerQuery]);

  const filterSidebarContent = (
    <div className="divide-y divide-[#ece2d8]/0">
      {/* Segment */}
      <FilterGroup title="Segment">
        <div className="space-y-2">
          {ALL_SEGMENTS.map((seg) => {
            const checked = selectedSegments.includes(seg);
            const count = products.filter((p) => p.segment === seg).length;
            return (
              <label
                key={seg}
                className="flex cursor-pointer items-center justify-between text-[13px] text-[#3a332e] hover:text-[#b83a14]"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setSelectedSegments((prev) => toggleArrayItem(prev, seg))
                    }
                    className="size-3.5 accent-[#b83a14]"
                  />
                  <span className={cn(checked && "font-medium text-[#b83a14]")}>
                    {seg}
                  </span>
                </span>
                <span className="font-mono text-[11px] text-[#9b8d82]">
                  {count}
                </span>
              </label>
            );
          })}
        </div>
      </FilterGroup>

      {/* Category */}
      <FilterGroup title="Category">
        <div className="space-y-2">
          {ALL_CATEGORIES.map((cat) => {
            const checked = selectedCategories.includes(cat);
            const count = products.filter((p) => p.category === cat).length;
            return (
              <label
                key={cat}
                className="flex cursor-pointer items-center justify-between text-[13px] text-[#3a332e] hover:text-[#b83a14]"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setSelectedCategories((prev) =>
                        toggleArrayItem(prev, cat)
                      )
                    }
                    className="size-3.5 accent-[#b83a14]"
                  />
                  <span className={cn(checked && "font-medium text-[#b83a14]")}>
                    {cat}
                  </span>
                </span>
                <span className="font-mono text-[11px] text-[#9b8d82]">
                  {count}
                </span>
              </label>
            );
          })}
        </div>
      </FilterGroup>

      {/* Designers / Brands */}
      <FilterGroup title="Designers & Brands">
        <div className="mb-3 flex items-center rounded-md border border-[#e6dcd2] bg-[#fcfaf8] px-2.5 py-1.5">
          <Search className="size-3.5 text-[#8a7c71]" />
          <input
            type="text"
            value={designerQuery}
            onChange={(e) => setDesignerQuery(e.target.value)}
            placeholder="Search designer..."
            aria-label="Search designer"
            className="w-full bg-transparent px-2 text-xs text-[#222222] placeholder:text-[#9b8d82] focus:outline-none"
          />
        </div>
        <div className="max-h-48 space-y-2 overflow-y-auto pr-1">
          {visibleDesigners.map((designer) => {
            const checked = selectedDesigners.includes(designer);
            const count = products.filter((p) => p.designer === designer).length;
            return (
              <label
                key={designer}
                className="flex cursor-pointer items-center justify-between text-[13px] text-[#3a332e] hover:text-[#b83a14]"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setSelectedDesigners((prev) =>
                        toggleArrayItem(prev, designer)
                      )
                    }
                    className="size-3.5 accent-[#b83a14]"
                  />
                  <span
                    className={cn(
                      "truncate",
                      checked && "font-medium text-[#b83a14]"
                    )}
                  >
                    {designer}
                  </span>
                </span>
                <span className="font-mono text-[11px] text-[#9b8d82]">
                  {count}
                </span>
              </label>
            );
          })}
        </div>
      </FilterGroup>

      {/* Occasion */}
      <FilterGroup title="Occasion">
        <div className="space-y-2">
          {ALL_OCCASIONS.map((occ) => {
            const checked = selectedOccasions.includes(occ);
            const count = products.filter((p) => p.occasion === occ).length;
            return (
              <label
                key={occ}
                className="flex cursor-pointer items-center justify-between text-[13px] text-[#3a332e] hover:text-[#b83a14]"
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() =>
                      setSelectedOccasions((prev) => toggleArrayItem(prev, occ))
                    }
                    className="size-3.5 accent-[#b83a14]"
                  />
                  <span className={cn(checked && "font-medium text-[#b83a14]")}>
                    {occ}
                  </span>
                </span>
                <span className="font-mono text-[11px] text-[#9b8d82]">
                  {count}
                </span>
              </label>
            );
          })}
        </div>
      </FilterGroup>

      {/* Price Range */}
      <FilterGroup title="Price Range">
        <div className="mb-3 flex flex-wrap gap-1.5">
          {PRICE_PRESETS.map((preset) => {
            const isSelected =
              minPrice === preset.min &&
              maxPrice === Math.min(preset.max, maxCatalogPrice);
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  if (isSelected) {
                    setMinPrice(0);
                    setMaxPrice(maxCatalogPrice);
                  } else {
                    setMinPrice(preset.min);
                    setMaxPrice(Math.min(preset.max, maxCatalogPrice));
                  }
                }}
                className={cn(
                  "cursor-pointer rounded-full border px-2.5 py-1 text-[11px] transition-colors",
                  isSelected
                    ? "border-[#b83a14] bg-[#fcf3ee] font-medium text-[#b83a14]"
                    : "border-[#e6dcd2] bg-white text-[#574c44] hover:border-[#b83a14]/60"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11.5px] text-[#6d6056]">
            <span>Up to</span>
            <span className="font-mono font-medium text-[#1a1a1a]">
              ${maxPrice.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min={200}
            max={maxCatalogPrice}
            step={50}
            value={maxPrice}
            aria-label="Maximum price"
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full cursor-pointer accent-[#b83a14]"
          />
        </div>
      </FilterGroup>

      {/* Size */}
      <FilterGroup title="Size" defaultOpen={false}>
        <div className="flex flex-wrap gap-1.5">
          {allSizes.map((size) => {
            const isSelected = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() =>
                  setSelectedSizes((prev) => toggleArrayItem(prev, size))
                }
                className={cn(
                  "min-w-[40px] cursor-pointer rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors",
                  isSelected
                    ? "border-[#1e1a17] bg-[#1e1a17] text-white"
                    : "border-[#e5dbd1] bg-white text-[#473e37] hover:border-[#1e1a17]"
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      {/* Color */}
      <FilterGroup title="Color" defaultOpen={false}>
        <div className="flex flex-wrap gap-2.5">
          {allColors.map((color) => {
            const isSelected = selectedColors.includes(color.name);
            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={`Filter by ${color.name}`}
                onClick={() =>
                  setSelectedColors((prev) => toggleArrayItem(prev, color.name))
                }
                className={cn(
                  "relative flex size-6 cursor-pointer items-center justify-center rounded-full border border-black/15 transition-transform",
                  isSelected
                    ? "scale-110 ring-2 ring-[#b83a14] ring-offset-2"
                    : "hover:scale-110"
                )}
                style={{ backgroundColor: color.hex }}
              >
                {isSelected && (
                  <Check className="size-3 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />
                )}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      {/* Availability & Edits */}
      <FilterGroup title="Availability & Edits">
        <div className="space-y-2.5">
          <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#3a332e] hover:text-[#b83a14]">
            <input
              type="checkbox"
              checked={onlyReadyToShip}
              onChange={(e) => setOnlyReadyToShip(e.target.checked)}
              className="size-3.5 accent-[#b83a14]"
            />
            <span>Ready To Ship (48h Dispatch)</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#3a332e] hover:text-[#b83a14]">
            <input
              type="checkbox"
              checked={onlyOnSale}
              onChange={(e) => setOnlyOnSale(e.target.checked)}
              className="size-3.5 accent-[#b83a14]"
            />
            <span>On Sale</span>
          </label>
          <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-[#3a332e] hover:text-[#b83a14]">
            <input
              type="checkbox"
              checked={onlyNew}
              onChange={(e) => setOnlyNew(e.target.checked)}
              className="size-3.5 accent-[#b83a14]"
            />
            <span>New Arrivals</span>
          </label>
        </div>
      </FilterGroup>
    </div>
  );

  return (
    <div className="w-full bg-white py-8 sm:py-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Breadcrumb & Page Title */}
        <div className="border-b border-[#ece2d8] pb-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-2 text-[11.5px] text-[#8a7c71]"
          >
            <Link href="/" className="hover:text-[#b83a14]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#1a1a1a]">Collections</span>
          </nav>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-1.5 flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#b83a14] uppercase">
                <Sparkles className="size-3.5" />
                <span>Curated Couture Catalog</span>
              </div>
              <h1 className="font-serif text-3xl font-normal tracking-tight text-[#1e1e1e] sm:text-4xl">
                {pageHeading}
              </h1>
            </div>

            <p className="font-mono text-xs tracking-widest text-[#7a6b60] uppercase">
              Showing {filteredProducts.length} of {products.length} Pieces
            </p>
          </div>
        </div>

        {/* Top Utility Toolbar */}
        <div className="my-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setMobileFilterOpen((prev) => !prev)}
              className="h-9 gap-2 rounded-md border-[#dfd4c8] bg-white px-3.5 text-xs font-medium text-[#1a1a1a] lg:hidden"
            >
              <SlidersHorizontal className="size-3.5" />
              <span>Filters</span>
              {activeFilterChips.length > 0 && (
                <span className="inline-flex size-4 items-center justify-center rounded-full bg-[#b83a14] text-[10px] text-white">
                  {activeFilterChips.length}
                </span>
              )}
            </Button>

            <div className="flex max-w-md flex-1 items-center rounded-md border border-[#e6dcd2] bg-[#fcfaf8] px-3 py-2">
              <Search className="size-4 shrink-0 text-[#7a6b60]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by piece, designer, occasion..."
                aria-label="Filter catalog"
                className="w-full bg-transparent px-2.5 text-xs text-[#1a1a1a] placeholder:text-[#8c7e73] focus:outline-none sm:text-[13px]"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-select"
                className="text-xs text-[#7a6b60] whitespace-nowrap"
              >
                Sort by:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-9 cursor-pointer rounded-md border border-[#e6dcd2] bg-white px-3 text-xs font-medium text-[#1a1a1a] focus:border-[#b83a14] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Savings</option>
              </select>
            </div>

            <div className="hidden items-center gap-1 rounded-md border border-[#e6dcd2] p-0.5 lg:flex">
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="3 column grid"
                onClick={() => setGridCols(3)}
                className={cn(
                  "h-7 px-2 text-[11px] font-medium",
                  gridCols === 3
                    ? "bg-[#1e1a17] text-white hover:bg-[#1e1a17] hover:text-white"
                    : "text-[#6d6056]"
                )}
              >
                3
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="4 column grid"
                onClick={() => setGridCols(4)}
                className={cn(
                  "h-7 gap-1 px-2 text-[11px] font-medium",
                  gridCols === 4
                    ? "bg-[#1e1a17] text-white hover:bg-[#1e1a17] hover:text-white"
                    : "text-[#6d6056]"
                )}
              >
                <LayoutGrid className="size-3" />
                <span>4</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {activeFilterChips.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {activeFilterChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#e6d5c8] bg-[#fcf3ee] px-3 py-1 text-xs text-[#9c2e0d] transition-colors hover:border-[#b83a14]"
              >
                <span>{chip.label}</span>
                <X className="size-3" />
              </button>
            ))}

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={clearAllFilters}
              className="h-7 gap-1 px-2.5 text-xs text-[#6d6056] hover:text-[#b83a14]"
            >
              <RotateCcw className="size-3" />
              <span>Clear All</span>
            </Button>
          </div>
        )}

        {/* Mobile Expandable Filter Panel */}
        {mobileFilterOpen && (
          <div className="mb-6 rounded-xl border border-[#ece2d8] bg-[#fdfaf7] px-4 py-2 lg:hidden">
            <div className="flex items-center justify-between border-b border-[#ece2d8] py-3">
              <span className="text-xs font-semibold tracking-widest uppercase">
                Filter Collections
              </span>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="Close filters"
                onClick={() => setMobileFilterOpen(false)}
              >
                <X className="size-4" />
              </Button>
            </div>
            {filterSidebarContent}
          </div>
        )}

        {/* Main Split Layout: Sticky Filter Sidebar + Dynamic Product Grid */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
          <aside
            aria-label="Product filters"
            className="hidden w-[265px] shrink-0 rounded-xl border border-[#efe5dc] bg-[#fdfaf7]/70 px-5 py-2 lg:sticky lg:top-[160px] lg:block"
          >
            <div className="flex items-center justify-between border-b border-[#ece2d8] py-3">
              <span className="text-xs font-semibold tracking-[0.16em] text-[#1a1a1a] uppercase">
                Refine By
              </span>
              {activeFilterChips.length > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="cursor-pointer text-[11px] font-medium text-[#b83a14] hover:underline"
                >
                  Reset
                </button>
              )}
            </div>
            {filterSidebarContent}
          </aside>

          {/* Product Grid */}
          <div className="min-w-0 flex-1">
            {filteredProducts.length > 0 ? (
              <div
                className={cn(
                  "grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2",
                  gridCols === 4 ? "lg:grid-cols-3 xl:grid-cols-4" : "lg:grid-cols-3"
                )}
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#e0d4c8] bg-[#fdfaf7] px-6 py-20 text-center">
                <p className="font-serif text-2xl text-[#1e1e1e]">
                  No matching pieces found
                </p>
                <p className="mt-2 max-w-md text-sm text-[#7a6b60]">
                  Try clearing one or more filters to explore our full couture
                  selection.
                </p>
                <Button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 h-10 gap-2 rounded-full bg-[#1e1a17] px-6 text-xs tracking-wider text-white uppercase hover:bg-[#b83a14]"
                >
                  <RotateCcw className="size-3.5" />
                  <span>Reset All Filters</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
