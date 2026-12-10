"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 1000;

export function SideCart() {
  const {
    items,
    isOpen,
    totalItems,
    subtotal,
    totalSavings,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [promoInput, setPromoInput] = React.useState("");
  const [appliedPromo, setAppliedPromo] = React.useState<string | null>(null);
  const [promoError, setPromoError] = React.useState("");

  React.useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeCart();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const promoDiscount = appliedPromo === "AZA10" ? Math.round(subtotal * 0.1) : 0;
  const finalTotal = Math.max(0, subtotal - promoDiscount);
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const shippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  function handleApplyPromo(e: React.FormEvent) {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === "AZA10") {
      setAppliedPromo("AZA10");
      setPromoError("");
    } else {
      setPromoError("Try code AZA10 for 10% couture privilege.");
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-[70] flex justify-end"
    >
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity"
      />

      {/* Slide-Over Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#ece2d8] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="size-4 text-[#b83a14]" />
            <h2 className="font-serif text-xl font-normal text-[#1e1e1e]">
              Shopping Bag
            </h2>
            <span className="rounded-full bg-[#fcf3ee] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#b83a14]">
              {totalItems}
            </span>
          </div>

          <div className="flex items-center gap-1">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="mr-2 cursor-pointer text-[11px] text-[#8a7c71] hover:text-[#b83a14]"
              >
                Clear
              </button>
            )}
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Close shopping bag"
              onClick={closeCart}
              className="text-[#333333] hover:bg-[#fcf3ee] hover:text-[#b83a14]"
            >
              <X className="size-4" />
            </Button>
          </div>
        </div>

        {/* Complimentary Express Shipping Bar */}
        {items.length > 0 && (
          <div className="border-b border-[#f1e9e1] bg-[#fdfaf7] px-5 py-3">
            <p className="text-[11.5px] text-[#4a4038]">
              {remainingForFreeShipping === 0 ? (
                <span className="font-medium text-[#2c5e3b]">
                  Complimentary Insured Express Shipping unlocked
                </span>
              ) : (
                <>
                  Add{" "}
                  <strong className="font-semibold text-[#b83a14]">
                    ${remainingForFreeShipping.toLocaleString()}
                  </strong>{" "}
                  more for complimentary express shipping
                </>
              )}
            </p>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#eadfd5]">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-300",
                  remainingForFreeShipping === 0
                    ? "bg-[#2c5e3b]"
                    : "bg-[#b83a14]"
                )}
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-[#fcf3ee] text-[#b83a14]">
                <ShoppingBag className="size-6" />
              </div>
              <p className="mt-4 font-serif text-xl text-[#1e1e1e]">
                Your bag is empty
              </p>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#7a6b60]">
                Discover handcrafted lehengas, sarees, groom sherwanis, and
                festive edits.
              </p>
              <Link
                href="/products"
                onClick={closeCart}
                className={cn(
                  buttonVariants(),
                  "mt-6 h-10 rounded-full bg-[#1e1a17] px-6 text-xs tracking-wider text-white uppercase hover:bg-[#b83a14]"
                )}
              >
                Shop Collections
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#efe5dc]">
              {items.map((item) => (
                <div key={item.cartItemId} className="flex gap-3.5 py-4">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeCart}
                    className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-lg bg-[#f5efe8]"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="80px"
                      className="object-cover object-top"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="truncate text-[10.5px] font-medium tracking-[0.14em] text-[#8a7566] uppercase">
                          {item.designer}
                        </span>
                        <button
                          type="button"
                          aria-label={`Remove ${item.title}`}
                          onClick={() => removeItem(item.cartItemId)}
                          className="cursor-pointer text-[#9b8d82] transition-colors hover:text-[#b83a14]"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>

                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeCart}
                        className="mt-0.5 line-clamp-1 font-serif text-[15px] text-[#1e1e1e] hover:text-[#b83a14]"
                      >
                        {item.title}
                      </Link>

                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[11px] text-[#6d6056]">
                        <span>Size: {item.size}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <span
                            className="inline-block size-2.5 rounded-full border border-black/15"
                            style={{ backgroundColor: item.colorHex }}
                          />
                          {item.colorName}
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      {/* Quantity Stepper */}
                      <div className="inline-flex items-center rounded-full border border-[#e3d7cb] bg-[#fdfaf7]">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.cartItemId, -1)}
                          className="flex size-7 cursor-pointer items-center justify-center text-[#4a4038] hover:text-[#b83a14]"
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-6 text-center font-mono text-xs font-medium text-[#1a1a1a]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.cartItemId, 1)}
                          className="flex size-7 cursor-pointer items-center justify-center text-[#4a4038] hover:text-[#b83a14]"
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-sm font-semibold text-[#1a1a1a]">
                          ${(item.price * item.quantity).toLocaleString()}
                        </span>
                        {item.originalPrice &&
                          item.originalPrice > item.price && (
                            <span className="ml-1.5 text-[11px] text-[#9b8e84] line-through">
                              $
                              {(
                                item.originalPrice * item.quantity
                              ).toLocaleString()}
                            </span>
                          )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#ece2d8] bg-[#fdfaf7] px-5 py-4">
            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="mb-3.5 flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (try AZA10)"
                aria-label="Promo code"
                className="h-9 flex-1 rounded-md border border-[#e2d6ca] bg-white px-3 text-xs text-[#1a1a1a] placeholder:text-[#9b8d82] focus:border-[#b83a14] focus:outline-none"
              />
              <Button
                type="submit"
                variant="outline"
                className="h-9 rounded-md border-[#1e1a17] px-4 text-[11px] font-medium tracking-wider uppercase hover:bg-[#1e1a17] hover:text-white"
              >
                Apply
              </Button>
            </form>
            {promoError && (
              <p className="mb-2 text-[11px] text-[#b83a14]">{promoError}</p>
            )}
            {appliedPromo && (
              <p className="mb-2 flex items-center gap-1 text-[11px] font-medium text-[#2c5e3b]">
                <Sparkles className="size-3" />
                <span>Code {appliedPromo} applied (-10%)</span>
              </p>
            )}

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#574c44]">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-[#b83a14]">
                  <span>Catalog Savings</span>
                  <span>-${totalSavings.toLocaleString()}</span>
                </div>
              )}
              {promoDiscount > 0 && (
                <div className="flex justify-between text-[#2c5e3b]">
                  <span>Privilege ({appliedPromo})</span>
                  <span>-${promoDiscount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#e8ddd2] pt-2 text-sm font-semibold text-[#1a1a1a]">
                <span>Estimated Total</span>
                <span>${finalTotal.toLocaleString()}</span>
              </div>
            </div>

            <Link
              href={
                appliedPromo
                  ? `/checkout?promo=${encodeURIComponent(appliedPromo)}`
                  : "/checkout"
              }
              onClick={closeCart}
              className={cn(
                buttonVariants(),
                "mt-4 h-11 w-full rounded-full bg-[#1e1a17] text-xs font-medium tracking-[0.16em] text-white uppercase hover:bg-[#b83a14]"
              )}
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
