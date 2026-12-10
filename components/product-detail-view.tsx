"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  Heart,
  MessageCircle,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { ProductCard } from "@/components/product-card";
import { Button, buttonVariants } from "@/components/ui/button";
import { type FashionProduct } from "@/lib/products";
import { cn } from "@/lib/utils";

interface DetailAccordionProps {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

function DetailAccordion({
  title,
  defaultOpen = false,
  children,
}: DetailAccordionProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className="border-b border-[#ece2d8] py-4">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between text-left"
      >
        <span className="text-xs font-semibold tracking-[0.14em] text-[#1a1a1a] uppercase">
          {title}
        </span>
        <ChevronDown
          className={cn(
            "size-4 text-[#7a6b60] transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      {open && (
        <div className="mt-3 text-[13px] leading-relaxed text-[#574c44]">
          {children}
        </div>
      )}
    </div>
  );
}

interface ProductDetailViewProps {
  product: FashionProduct;
  relatedProducts: FashionProduct[];
}

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const { addItem } = useCart();
  const galleryImages = React.useMemo(() => {
    const list =
      product.gallery && product.gallery.length > 0
        ? product.gallery
        : [product.primaryImage];
    return Array.from(new Set(list));
  }, [product.gallery, product.primaryImage]);

  const [activeImageIdx, setActiveImageIdx] = React.useState(0);
  const [isZoomed, setIsZoomed] = React.useState(false);
  const [zoomOrigin, setZoomOrigin] = React.useState("50% 35%");
  const [selectedColor, setSelectedColor] = React.useState(0);
  const [selectedSize, setSelectedSize] = React.useState(
    product.sizes[1] ?? product.sizes[0] ?? "M"
  );
  const [wishlisted, setWishlisted] = React.useState(false);
  const [addedToBag, setAddedToBag] = React.useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = React.useState(false);
  const [customMeasurements, setCustomMeasurements] = React.useState({
    chest: "",
    waist: "",
    hip: "",
    length: "",
  });

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : null;

  function handleImagePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  }

  function handleAddToBag() {
    const color = activeColor ?? { name: "Signature", hex: "#1e1a17" };
    addItem({
      productId: product.id,
      slug: product.slug,
      designer: product.designer,
      title: product.title,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.primaryImage,
      size: selectedSize,
      colorName: color.name,
      colorHex: color.hex,
      deliveryNote: product.deliveryNote,
      customMeasurements:
        selectedSize === "Custom" ? customMeasurements : undefined,
    });
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 2400);
  }

  const activeImage = galleryImages[activeImageIdx] ?? product.primaryImage;
  const activeColor = product.colors[selectedColor] ?? product.colors[0];

  return (
    <div className="w-full bg-white py-8 sm:py-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-[11.5px] text-[#8a7c71]"
        >
          <Link href="/" className="hover:text-[#b83a14]">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-[#b83a14]">
            Collections
          </Link>
          <span>/</span>
          <Link
            href={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#b83a14]"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="truncate text-[#1a1a1a]">{product.title}</span>
        </nav>

        {/* Main 2-Column Couture Showcase */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Column: Multi-Angle Gallery */}
          <div className="flex flex-col-reverse gap-4 sm:flex-row lg:col-span-7">
            {/* Thumbnails Rail */}
            {galleryImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1 sm:w-20 sm:shrink-0 sm:flex-col sm:overflow-visible sm:pb-0">
                {galleryImages.map((src, idx) => {
                  const isActive = idx === activeImageIdx;
                  return (
                    <button
                      key={`${src}-${idx}`}
                      type="button"
                      onClick={() => {
                        setActiveImageIdx(idx);
                        setIsZoomed(false);
                      }}
                      aria-label={`View angle ${idx + 1}`}
                      className={cn(
                        "relative aspect-[3/4] w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 bg-[#f5efe8] transition-all sm:w-full",
                        isActive
                          ? "border-[#b83a14] shadow-sm"
                          : "border-transparent opacity-70 hover:opacity-100"
                      )}
                    >
                      <Image
                        src={src}
                        alt={`${product.title} thumbnail ${idx + 1}`}
                        fill
                        sizes="80px"
                        style={{
                          objectPosition: product.objectPosition ?? "50% 15%",
                        }}
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* Main Hero Portrait Stage */}
            <div
              onClick={() => setIsZoomed((prev) => !prev)}
              onPointerMove={handleImagePointerMove}
              onPointerLeave={() => setIsZoomed(false)}
              className={cn(
                "relative aspect-[3/4] flex-1 overflow-hidden rounded-2xl bg-[#f5efe8]",
                isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
              )}
            >
              <Image
                src={activeImage}
                alt={`${product.designer} — ${product.title}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 52vw"
                style={{
                  objectPosition: product.objectPosition ?? "50% 15%",
                  transformOrigin: zoomOrigin,
                }}
                className={cn(
                  "object-cover transition-transform duration-300 ease-out",
                  isZoomed ? "scale-[1.85]" : "scale-100"
                )}
              />

              {product.badge && (
                <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-white/90 px-3 py-1 text-[10.5px] font-medium tracking-[0.16em] text-[#1e1a17] uppercase shadow-xs backdrop-blur-sm">
                  {product.badge}
                </span>
              )}

              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                onClick={(e) => {
                  e.stopPropagation();
                  setIsZoomed((prev) => !prev);
                }}
                className="absolute right-4 bottom-4 z-10 size-9 rounded-full bg-white/90 text-[#1e1a17] shadow-sm backdrop-blur-sm hover:bg-white"
              >
                {isZoomed ? (
                  <ZoomOut className="size-4" />
                ) : (
                  <ZoomIn className="size-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Right Column: Sticky Atelier Purchase Panel */}
          <div className="lg:sticky lg:top-[160px] lg:col-span-5">
            {/* Designer & SKU */}
            <div className="flex items-center justify-between gap-3">
              <Link
                href={`/products?designer=${encodeURIComponent(product.designer)}`}
                className="text-xs font-semibold tracking-[0.18em] text-[#b83a14] uppercase hover:underline"
              >
                {product.designer}
              </Link>
              <span className="font-mono text-[11px] tracking-wider text-[#9b8d82]">
                {product.id.toUpperCase()}
              </span>
            </div>

            <h1 className="mt-2 font-serif text-2xl leading-snug font-normal tracking-tight text-[#1e1e1e] sm:text-3xl lg:text-[34px]">
              {product.title}
            </h1>

            {/* Occasion & Segment tags */}
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[#7a6b60]">
              <span className="rounded-full bg-[#f6f1eb] px-2.5 py-0.5">
                {product.segment}
              </span>
              <span className="rounded-full bg-[#f6f1eb] px-2.5 py-0.5">
                {product.category}
              </span>
              {product.occasion && (
                <span className="rounded-full bg-[#fcf3ee] px-2.5 py-0.5 text-[#b83a14]">
                  {product.occasion}
                </span>
              )}
            </div>

            {/* Price Row */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3 border-b border-[#ece2d8] pb-5">
              <span className="text-2xl font-semibold text-[#1a1a1a]">
                ${product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-base text-[#9b8e84] line-through">
                  ${product.originalPrice.toLocaleString()}
                </span>
              )}
              {discountPercent && (
                <span className="rounded-full bg-[#fcf3ee] px-2.5 py-0.5 text-xs font-medium text-[#b83a14]">
                  Save {discountPercent}%
                </span>
              )}
              <span className="ml-auto text-xs text-[#6d6056]">
                {product.deliveryNote}
              </span>
            </div>

            {/* Color Swatches */}
            {activeColor && (
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium tracking-wider text-[#574c44] uppercase">
                    Color:{" "}
                    <span className="font-semibold text-[#1a1a1a]">
                      {activeColor.name}
                    </span>
                  </span>
                </div>
                <div className="mt-2.5 flex items-center gap-2.5">
                  {product.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      type="button"
                      aria-label={`Select color ${color.name}`}
                      onClick={() => setSelectedColor(idx)}
                      className={cn(
                        "flex size-7 cursor-pointer items-center justify-center rounded-full border border-black/15 transition-transform",
                        selectedColor === idx
                          ? "scale-110 ring-2 ring-[#1e1a17] ring-offset-2"
                          : "hover:scale-105"
                      )}
                      style={{ backgroundColor: color.hex }}
                    >
                      {selectedColor === idx && (
                        <Check className="size-3.5 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector + Size Guide */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium tracking-wider text-[#574c44] uppercase">
                  Select Size:{" "}
                  <span className="font-semibold text-[#1a1a1a]">
                    {selectedSize}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#b83a14] hover:underline"
                >
                  <Ruler className="size-3.5" />
                  <span>Size Guide</span>
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSelected = size === selectedSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={cn(
                        "h-10 min-w-[52px] cursor-pointer rounded-md border px-3.5 text-xs font-medium transition-all",
                        isSelected
                          ? "border-[#1e1a17] bg-[#1e1a17] text-white shadow-xs"
                          : "border-[#dfd4c8] bg-white text-[#333333] hover:border-[#1e1a17]"
                      )}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {/* Bespoke Tailoring Measurements Panel when Custom is selected */}
              {selectedSize === "Custom" && (
                <div className="mt-4 rounded-xl border border-[#e6dcd2] bg-[#fdfaf7] p-4">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#b83a14] uppercase">
                    Bespoke Tailoring Measurements (Inches)
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {(
                      [
                        ["chest", "Chest / Bust"],
                        ["waist", "Waist"],
                        ["hip", "Hip"],
                        ["length", "Length"],
                      ] as const
                    ).map(([field, label]) => (
                      <label key={field} className="block">
                        <span className="mb-1 block text-[10.5px] text-[#6d6056]">
                          {label}
                        </span>
                        <input
                          type="text"
                          value={customMeasurements[field]}
                          onChange={(e) =>
                            setCustomMeasurements((prev) => ({
                              ...prev,
                              [field]: e.target.value,
                            }))
                          }
                          placeholder='e.g. 38"'
                          className="h-8 w-full rounded border border-[#dfd4c8] bg-white px-2 text-xs text-[#1a1a1a] focus:border-[#b83a14] focus:outline-none"
                        />
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Primary CTA Actions */}
            <div className="mt-7 flex flex-col gap-3">
              <div className="flex gap-3">
                <Button
                  type="button"
                  onClick={handleAddToBag}
                  className={cn(
                    "h-12 flex-1 gap-2 rounded-full text-xs font-medium tracking-[0.16em] uppercase transition-colors",
                    addedToBag
                      ? "bg-[#2c5e3b] text-white hover:bg-[#2c5e3b]"
                      : "bg-[#1e1a17] text-white hover:bg-[#b83a14]"
                  )}
                >
                  {addedToBag ? (
                    <>
                      <Check className="size-4" />
                      <span>Added to Shopping Bag · {selectedSize}</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="size-4" />
                      <span>Add to Shopping Bag</span>
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Save to wishlist"
                  }
                  onClick={() => setWishlisted((prev) => !prev)}
                  className={cn(
                    "size-12 shrink-0 rounded-full border-[#dfd4c8]",
                    wishlisted
                      ? "border-[#b83a14] bg-[#fcf3ee] text-[#b83a14]"
                      : "text-[#1e1a17] hover:border-[#b83a14] hover:text-[#b83a14]"
                  )}
                >
                  <Heart
                    className={cn(
                      "size-5",
                      wishlisted && "fill-[#b83a14] text-[#b83a14]"
                    )}
                  />
                </Button>
              </div>

              <a
                href={`https://wa.me/8801896263647?text=${encodeURIComponent(
                  `Hi Taskco Couture Concierge, I'd like styling assistance for ${product.designer} — ${product.title}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 w-full gap-2 rounded-full border-[#dfd4c8] bg-[#fcf8f4] text-xs font-medium tracking-wider text-[#222222] uppercase hover:border-[#25D366] hover:bg-[#f4fbf6] hover:text-[#177a3c]"
                )}
              >
                <MessageCircle className="size-4 text-[#25D366]" />
                <span>WhatsApp Stylist for Customizations</span>
              </a>
            </div>

            {/* Atelier Promises */}
            <div className="mt-7 grid grid-cols-3 gap-3 rounded-xl border border-[#efe5dc] bg-[#fdfaf7] p-4 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="size-4 text-[#b83a14]" />
                <span className="text-[11px] font-medium text-[#2c2520]">
                  100% Authentic
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="size-4 text-[#b83a14]" />
                <span className="text-[11px] font-medium text-[#2c2520]">
                  Insured Express
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Sparkles className="size-4 text-[#b83a14]" />
                <span className="text-[11px] font-medium text-[#2c2520]">
                  Artisanal Finish
                </span>
              </div>
            </div>

            {/* Expandable Details Accordions */}
            <div className="mt-6 border-t border-[#ece2d8]">
              <DetailAccordion
                title="Craftsmanship & Silhouette Details"
                defaultOpen
              >
                <p>
                  {product.description ??
                    "Crafted in small batches by master artisans with fine hand-finished trims and breathable inner lining."}
                </p>
                {product.fabric && (
                  <p className="mt-2.5">
                    <strong className="font-medium text-[#1a1a1a]">
                      Fabric:
                    </strong>{" "}
                    {product.fabric}
                  </p>
                )}
                {product.craftsmanship && (
                  <p className="mt-1.5">
                    <strong className="font-medium text-[#1a1a1a]">
                      Craftsmanship:
                    </strong>{" "}
                    {product.craftsmanship}
                  </p>
                )}
              </DetailAccordion>

              <DetailAccordion title="Delivery, Alterations & Returns">
                <p>
                  Estimated dispatch:{" "}
                  <strong className="font-medium text-[#1a1a1a]">
                    {product.deliveryNote}
                  </strong>
                  . Ready-to-ship styles are eligible for complimentary size
                  exchange within 7 days of delivery. Made-to-order and custom
                  tailored pieces are crafted specifically to your measurements.
                </p>
              </DetailAccordion>

              <DetailAccordion title="Care & Storage">
                <p>
                  Specialist dry clean only. Store wrapped in breathable unbleached
                  muslin away from direct sunlight and moisture to preserve
                  metallic zari and hand-embroidery brilliance.
                </p>
              </DetailAccordion>
            </div>
          </div>
        </div>

        {/* Related Couture Pieces */}
        {relatedProducts.length > 0 && (
          <section
            aria-labelledby="related-products-heading"
            className="mt-16 border-t border-[#efe5dc] pt-12 sm:mt-20 sm:pt-14"
          >
            <div className="mb-7 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#b83a14] uppercase">
                  Curated Pairings
                </p>
                <h2
                  id="related-products-heading"
                  className="mt-1.5 font-serif text-2xl font-normal tracking-tight text-[#1e1e1e] sm:text-3xl"
                >
                  You May Also Love
                </h2>
              </div>

              <Link
                href="/products"
                className="text-xs font-medium tracking-wider text-[#b83a14] uppercase hover:underline"
              >
                View All Collections
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Size Guide"
          onClick={() => setSizeGuideOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#ece2d8] pb-3">
              <h3 className="font-serif text-xl text-[#1e1e1e]">
                Couture Size Guide (Inches)
              </h3>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="Close size guide"
                onClick={() => setSizeGuideOpen(false)}
              >
                <X className="size-4" />
              </Button>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#ece2d8] text-[#7a6b60] uppercase">
                    <th className="py-2 pr-3 font-medium">Size</th>
                    <th className="py-2 pr-3 font-medium">Bust / Chest</th>
                    <th className="py-2 pr-3 font-medium">Waist</th>
                    <th className="py-2 font-medium">Hip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f2ebe3] text-[#2c2520]">
                  <tr>
                    <td className="py-2.5 pr-3 font-medium">XS / 36</td>
                    <td className="py-2.5 pr-3">32–33&quot;</td>
                    <td className="py-2.5 pr-3">26–27&quot;</td>
                    <td className="py-2.5">35–36&quot;</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-medium">S / 38</td>
                    <td className="py-2.5 pr-3">34–35&quot;</td>
                    <td className="py-2.5 pr-3">28–29&quot;</td>
                    <td className="py-2.5">37–38&quot;</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-medium">M / 40</td>
                    <td className="py-2.5 pr-3">36–37&quot;</td>
                    <td className="py-2.5 pr-3">30–31&quot;</td>
                    <td className="py-2.5">39–40&quot;</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-medium">L / 42</td>
                    <td className="py-2.5 pr-3">38–40&quot;</td>
                    <td className="py-2.5 pr-3">32–34&quot;</td>
                    <td className="py-2.5">41–43&quot;</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-3 font-medium">XL / 44</td>
                    <td className="py-2.5 pr-3">41–43&quot;</td>
                    <td className="py-2.5 pr-3">35–37&quot;</td>
                    <td className="py-2.5">44–46&quot;</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
