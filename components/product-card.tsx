"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { type FashionProduct } from "@/lib/products";
import { cn } from "@/lib/utils";

export type { FashionProduct };

interface ProductCardProps {
  product: FashionProduct;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = React.useState(0);
  const [selectedSize, setSelectedSize] = React.useState(
    product.sizes[1] ?? product.sizes[0] ?? "M"
  );
  const [addedToBag, setAddedToBag] = React.useState(false);

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const color = product.colors[selectedColor] ?? {
      name: "Signature",
      hex: "#1e1a17",
    };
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
    });
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 1800);
  }

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : null;

  return (
    <article className={cn("group flex flex-col", className)}>
      {/* Portrait Image Stage */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#f5efe8]">
        <Link href={product.href} className="relative block h-full w-full">
          <Image
            src={product.primaryImage}
            alt={`${product.designer} ${product.title}`}
            fill
            sizes="(max-width: 640px) 78vw, (max-width: 1024px) 44vw, 24vw"
            style={{ objectPosition: product.objectPosition ?? "50% 15%" }}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Top-Left Editorial Badge */}
        {product.badge && (
          <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] text-[#1e1a17] uppercase shadow-xs backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        {/* Bottom Hover Quick-Size & Quick-Add Bar */}
        <div className="absolute inset-x-2.5 bottom-2.5 z-10 translate-y-3 rounded-lg border border-white/50 bg-white/95 p-2.5 opacity-0 shadow-lg backdrop-blur-md transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
          <div className="mb-2 flex items-center justify-between gap-1">
            <div className="flex flex-wrap items-center gap-1">
              {product.sizes.map((size) => {
                const isSelected = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setSelectedSize(size);
                    }}
                    className={cn(
                      "h-6 min-w-[26px] cursor-pointer rounded px-1.5 text-[10px] font-medium transition-colors",
                      isSelected
                        ? "bg-[#1e1a17] text-white"
                        : "bg-[#f4eee8] text-[#4a4038] hover:bg-[#e7ddd2]"
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <Button
            type="button"
            onClick={handleQuickAdd}
            className={cn(
              "h-8 w-full gap-1.5 rounded-md text-[11px] font-medium tracking-[0.12em] uppercase transition-colors",
              addedToBag
                ? "bg-[#2c5e3b] text-white hover:bg-[#2c5e3b]"
                : "bg-[#1e1a17] text-white hover:bg-[#b83a14]"
            )}
          >
            {addedToBag ? (
              <>
                <Check className="size-3.5" />
                <span>Added · {selectedSize}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="size-3.5" />
                <span>Quick Add</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Product Metadata */}
      <div className="mt-3.5 flex flex-1 flex-col px-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[11px] font-medium tracking-[0.14em] text-[#8a7566] uppercase">
            {product.designer}
          </span>
          <span className="shrink-0 text-[10.5px] text-[#7a6b60]">
            {product.deliveryNote}
          </span>
        </div>

        <Link
          href={product.href}
          className="mt-1 line-clamp-1 font-serif text-[16px] leading-snug text-[#1e1e1e] transition-colors group-hover:text-[#b83a14]"
        >
          {product.title}
        </Link>

        {/* Price + Swatches Row */}
        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-[14px] font-semibold text-[#1a1a1a]">
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-[12px] text-[#9b8e84] line-through">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
            {discountPercent && (
              <span className="text-[10.5px] font-medium text-[#b83a14]">
                {discountPercent}% OFF
              </span>
            )}
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5">
            {product.colors.map((color, idx) => (
              <button
                key={color.name}
                type="button"
                aria-label={`Select color ${color.name}`}
                title={color.name}
                onClick={() => setSelectedColor(idx)}
                className={cn(
                  "size-3 cursor-pointer rounded-full border border-black/15 transition-transform",
                  selectedColor === idx
                    ? "scale-110 ring-1 ring-[#1e1a17] ring-offset-2"
                    : "hover:scale-110"
                )}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
