"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from "lucide-react";

import { useCart, type CartItem } from "@/components/cart-provider";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DeliveryMethod = "express" | "pickup";
type PaymentMethod = "card" | "netbanking" | "paypal" | "cod";

interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  email: string;
  addressSummary: string;
  deliveryMethod: DeliveryMethod;
  paymentLabel: string;
  items: CartItem[];
  totalPaid: number;
}

const FREE_SHIPPING_THRESHOLD = 1000;
const EXPRESS_FEE = 35;

export function CheckoutView() {
  const searchParams = useSearchParams();
  const { items, subtotal, totalSavings, clearCart } = useCart();

  const initialPromo =
    searchParams.get("promo")?.toUpperCase() === "AZA10" ? "AZA10" : null;

  const [promoInput, setPromoInput] = React.useState(initialPromo ?? "");
  const [appliedPromo, setAppliedPromo] = React.useState<string | null>(
    initialPromo
  );
  const [promoError, setPromoError] = React.useState("");

  const [deliveryMethod, setDeliveryMethod] =
    React.useState<DeliveryMethod>("express");
  const [paymentMethod, setPaymentMethod] =
    React.useState<PaymentMethod>("card");

  const [shipping, setShipping] = React.useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "Dhaka",
    postalCode: "1212",
    country: "Bangladesh",
    note: "",
  });

  const [cardDetails, setCardDetails] = React.useState({
    number: "",
    expiry: "",
    cvc: "",
    holder: "",
  });

  const [formError, setFormError] = React.useState("");
  const [receipt, setReceipt] = React.useState<OrderReceipt | null>(null);

  const promoDiscount =
    appliedPromo === "AZA10" ? Math.round(subtotal * 0.1) : 0;
  const shippingFee =
    deliveryMethod === "pickup" || subtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : EXPRESS_FEE;
  const grandTotal = Math.max(0, subtotal - promoDiscount + shippingFee);

  function handleFillFromProfile() {
    try {
      const raw = window.localStorage.getItem("fashiontheme-profile-v1");
      if (!raw) return;
      const saved = JSON.parse(raw) as {
        name?: string;
        email?: string;
        phone?: string;
        address?: string;
      };
      setShipping((prev) => ({
        ...prev,
        fullName: saved.name ?? prev.fullName,
        email: saved.email ?? prev.email,
        phone: saved.phone ?? prev.phone,
        address: saved.address ?? prev.address,
      }));
    } catch {
      // Ignore storage errors
    }
  }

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

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    if (
      !shipping.fullName.trim() ||
      !shipping.email.trim() ||
      !shipping.phone.trim()
    ) {
      setFormError("Please complete your name, email, and phone number.");
      return;
    }
    if (deliveryMethod === "express" && !shipping.address.trim()) {
      setFormError("Please enter your delivery street address.");
      return;
    }
    if (
      paymentMethod === "card" &&
      (!cardDetails.number.trim() ||
        !cardDetails.expiry.trim() ||
        !cardDetails.cvc.trim())
    ) {
      setFormError("Please enter your card number, expiry, and CVC.");
      return;
    }

    setFormError("");
    const paymentLabels: Record<PaymentMethod, string> = {
      card: "Credit / Debit Card",
      netbanking: "Net Banking / Mobile Wallet",
      paypal: "PayPal Express",
      cod: "Cash on Delivery (COD)",
    };

    const orderNum = `TC-${Math.floor(100000 + Math.random() * 900000)}`;
    setReceipt({
      orderNumber: orderNum,
      customerName: shipping.fullName.trim(),
      email: shipping.email.trim(),
      addressSummary:
        deliveryMethod === "pickup"
          ? "Boutique Pickup — Level 9, Manama M S Tower, Gulshan-Badda Link Road, Dhaka 1212"
          : `${shipping.address.trim()}, ${shipping.city} ${shipping.postalCode}, ${shipping.country}`,
      deliveryMethod,
      paymentLabel: paymentLabels[paymentMethod],
      items: [...items],
      totalPaid: grandTotal,
    });
    clearCart();
  }

  if (receipt) {
    return (
      <div className="w-full bg-[#fdfaf7] py-12 sm:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-2xl rounded-2xl border border-[#ece2d8] bg-white p-6 shadow-sm sm:p-10">
            <div className="text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#eef7f0] text-[#2c5e3b]">
                <CheckCircle2 className="size-8" />
              </div>
              <p className="mt-4 text-[11px] font-medium tracking-[0.22em] text-[#b83a14] uppercase">
                Order Confirmed
              </p>
              <h1 className="mt-1.5 font-serif text-3xl font-normal text-[#1e1e1e]">
                Thank You, {receipt.customerName}
              </h1>
              <p className="mt-2 text-sm text-[#6d6056]">
                Your couture order{" "}
                <strong className="font-mono text-[#1a1a1a]">
                  {receipt.orderNumber}
                </strong>{" "}
                has been confirmed. A summary has been prepared for{" "}
                <span className="text-[#1a1a1a]">{receipt.email}</span>.
              </p>
            </div>

            <div className="mt-8 space-y-4 rounded-xl border border-[#efe5dc] bg-[#fdfaf7] p-5 text-xs">
              <div className="flex flex-col justify-between gap-1 sm:flex-row">
                <span className="text-[#7a6b60]">Delivery Destination</span>
                <span className="font-medium text-[#1a1a1a] sm:text-right">
                  {receipt.addressSummary}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7a6b60]">Payment Method</span>
                <span className="font-medium text-[#1a1a1a]">
                  {receipt.paymentLabel}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#e8ddd2] pt-3 text-sm font-semibold text-[#1a1a1a]">
                <span>Total Amount</span>
                <span>${receipt.totalPaid.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-6 divide-y divide-[#efe5dc]">
              {receipt.items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="flex items-center justify-between gap-4 py-3 text-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative aspect-[3/4] w-12 shrink-0 overflow-hidden rounded bg-[#f5efe8]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="48px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="text-[10px] tracking-wider text-[#8a7566] uppercase">
                        {item.designer}
                      </p>
                      <p className="font-serif text-sm text-[#1e1e1e]">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#6d6056]">
                        Size: {item.size} · Qty: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold text-[#1a1a1a]">
                    ${(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/products"
                className={cn(
                  buttonVariants(),
                  "h-10 rounded-full bg-[#1e1a17] px-6 text-xs tracking-wider text-white uppercase hover:bg-[#b83a14]"
                )}
              >
                Continue Shopping
              </Link>
              <Link
                href="/profile"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-10 rounded-full border-[#dfd4c8] px-6 text-xs tracking-wider uppercase hover:border-[#1e1a17]"
                )}
              >
                View Profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="w-full bg-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-[#e0d4c8] bg-[#fdfaf7] px-6 py-14 text-center">
            <ShoppingBag className="mx-auto size-10 text-[#b83a14]" />
            <h1 className="mt-4 font-serif text-2xl text-[#1e1e1e]">
              Your Shopping Bag is Empty
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#6d6056]">
              Add a handcrafted lehenga, saree, groom sherwani, or kids edit
              piece to proceed to checkout.
            </p>
            <Link
              href="/products"
              className={cn(
                buttonVariants(),
                "mt-6 h-10 rounded-full bg-[#1e1a17] px-6 text-xs tracking-wider text-white uppercase hover:bg-[#b83a14]"
              )}
            >
              Explore Collections
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#fdfaf7]/60 py-8 sm:py-12">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#ece2d8] pb-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-2 text-[11.5px] text-[#8a7c71]"
          >
            <Link href="/" className="hover:text-[#b83a14]">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#b83a14]">
              Collections
            </Link>
            <span>/</span>
            <span className="text-[#1a1a1a]">Checkout</span>
          </nav>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="mb-1.5 flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#b83a14] uppercase">
                <Lock className="size-3.5" />
                <span>Secure Couture Checkout</span>
              </div>
              <h1 className="font-serif text-3xl font-normal tracking-tight text-[#1e1e1e] sm:text-4xl">
                Complete Your Order
              </h1>
            </div>

            <button
              type="button"
              onClick={handleFillFromProfile}
              className="cursor-pointer self-start text-xs font-medium text-[#b83a14] hover:underline sm:self-auto"
            >
              Auto-fill from Saved Profile
            </button>
          </div>
        </div>

        {/* 2-Column Checkout Form & Summary */}
        <form
          onSubmit={handlePlaceOrder}
          className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start"
        >
          {/* Left Column: Shipping, Delivery, Payment */}
          <div className="space-y-6 lg:col-span-7">
            {/* Step 1: Contact & Shipping */}
            <section className="rounded-2xl border border-[#ece2d8] bg-white p-6">
              <h2 className="font-serif text-xl text-[#1e1e1e]">
                1. Contact &amp; Shipping Information
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-medium text-[#4a4038]">
                    Full Name *
                  </span>
                  <input
                    required
                    type="text"
                    value={shipping.fullName}
                    onChange={(e) =>
                      setShipping((p) => ({ ...p, fullName: e.target.value }))
                    }
                    placeholder="Aryan Chowdhury"
                    className="h-10 w-full rounded-md border border-[#dfd4c8] px-3.5 text-sm focus:border-[#b83a14] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#4a4038]">
                    Email Address *
                  </span>
                  <input
                    required
                    type="email"
                    value={shipping.email}
                    onChange={(e) =>
                      setShipping((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="h-10 w-full rounded-md border border-[#dfd4c8] px-3.5 text-sm focus:border-[#b83a14] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#4a4038]">
                    Phone / WhatsApp *
                  </span>
                  <input
                    required
                    type="tel"
                    value={shipping.phone}
                    onChange={(e) =>
                      setShipping((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+88 01896 263647"
                    className="h-10 w-full rounded-md border border-[#dfd4c8] px-3.5 text-sm focus:border-[#b83a14] focus:outline-none"
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-medium text-[#4a4038]">
                    Street Address *
                  </span>
                  <input
                    type="text"
                    value={shipping.address}
                    onChange={(e) =>
                      setShipping((p) => ({ ...p, address: e.target.value }))
                    }
                    placeholder="Level 9, Manama M S Tower, Gulshan-Badda Link Road"
                    className="h-10 w-full rounded-md border border-[#dfd4c8] px-3.5 text-sm focus:border-[#b83a14] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#4a4038]">
                    City
                  </span>
                  <input
                    type="text"
                    value={shipping.city}
                    onChange={(e) =>
                      setShipping((p) => ({ ...p, city: e.target.value }))
                    }
                    className="h-10 w-full rounded-md border border-[#dfd4c8] px-3.5 text-sm focus:border-[#b83a14] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-medium text-[#4a4038]">
                    Postal Code
                  </span>
                  <input
                    type="text"
                    value={shipping.postalCode}
                    onChange={(e) =>
                      setShipping((p) => ({ ...p, postalCode: e.target.value }))
                    }
                    className="h-10 w-full rounded-md border border-[#dfd4c8] px-3.5 text-sm focus:border-[#b83a14] focus:outline-none"
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-medium text-[#4a4038]">
                    Country / Region
                  </span>
                  <select
                    value={shipping.country}
                    onChange={(e) =>
                      setShipping((p) => ({ ...p, country: e.target.value }))
                    }
                    className="h-10 w-full rounded-md border border-[#dfd4c8] bg-white px-3 text-sm focus:border-[#b83a14] focus:outline-none"
                  >
                    <option>Bangladesh</option>
                    <option>India</option>
                    <option>United Kingdom</option>
                    <option>United Arab Emirates</option>
                    <option>United States</option>
                  </select>
                </label>
              </div>
            </section>

            {/* Step 2: Delivery Method */}
            <section className="rounded-2xl border border-[#ece2d8] bg-white p-6">
              <h2 className="font-serif text-xl text-[#1e1e1e]">
                2. Delivery Method
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod("express")}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-left transition-all",
                    deliveryMethod === "express"
                      ? "border-[#b83a14] bg-[#fcf3ee]/70"
                      : "border-[#e6dcd2] hover:border-[#c8b8a8]"
                  )}
                >
                  <Truck className="mt-0.5 size-4 shrink-0 text-[#b83a14]" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#1e1e1e]">
                        Insured Express Courier
                      </span>
                      <span className="text-xs font-semibold text-[#b83a14]">
                        {subtotal >= FREE_SHIPPING_THRESHOLD
                          ? "FREE"
                          : `$${EXPRESS_FEE}`}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#6d6056]">
                      Garment-bag protective courier · 3–5 business days
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliveryMethod("pickup")}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-xl border p-4 text-left transition-all",
                    deliveryMethod === "pickup"
                      ? "border-[#b83a14] bg-[#fcf3ee]/70"
                      : "border-[#e6dcd2] hover:border-[#c8b8a8]"
                  )}
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-[#b83a14]" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#1e1e1e]">
                        Flagship Boutique Pickup
                      </span>
                      <span className="text-xs font-semibold text-[#2c5e3b]">
                        FREE
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#6d6056]">
                      Complimentary fitting at Gulshan-Badda Flagship Atelier
                    </p>
                  </div>
                </button>
              </div>
            </section>

            {/* Step 3: Payment Method */}
            <section className="rounded-2xl border border-[#ece2d8] bg-white p-6">
              <h2 className="font-serif text-xl text-[#1e1e1e]">
                3. Payment Method
              </h2>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {(
                  [
                    ["card", "Card"],
                    ["netbanking", "Net Banking"],
                    ["paypal", "PayPal"],
                    ["cod", "Cash on Delivery"],
                  ] as const
                ).map(([methodId, label]) => {
                  const isActive = paymentMethod === methodId;
                  return (
                    <button
                      key={methodId}
                      type="button"
                      onClick={() => setPaymentMethod(methodId)}
                      className={cn(
                        "cursor-pointer rounded-lg border px-3 py-2.5 text-xs font-medium transition-all",
                        isActive
                          ? "border-[#1e1a17] bg-[#1e1a17] text-white"
                          : "border-[#e2d6ca] bg-[#fdfaf7] text-[#4a4038] hover:border-[#1e1a17]"
                      )}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              {paymentMethod === "card" && (
                <div className="mt-5 grid grid-cols-1 gap-3.5 rounded-xl border border-[#efe5dc] bg-[#fdfaf7] p-4 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="mb-1 block text-xs font-medium text-[#4a4038]">
                      Card Number
                    </span>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardDetails.number}
                        onChange={(e) =>
                          setCardDetails((p) => ({
                            ...p,
                            number: e.target.value,
                          }))
                        }
                        placeholder="4532 •••• •••• 8810"
                        className="h-9 w-full rounded-md border border-[#dfd4c8] bg-white pr-10 pl-3 text-xs focus:border-[#b83a14] focus:outline-none"
                      />
                      <CreditCard className="absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#8a7c71]" />
                    </div>
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-[#4a4038]">
                      Expiry (MM/YY)
                    </span>
                    <input
                      type="text"
                      value={cardDetails.expiry}
                      onChange={(e) =>
                        setCardDetails((p) => ({ ...p, expiry: e.target.value }))
                      }
                      placeholder="09/29"
                      className="h-9 w-full rounded-md border border-[#dfd4c8] bg-white px-3 text-xs focus:border-[#b83a14] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-[#4a4038]">
                      CVC
                    </span>
                    <input
                      type="text"
                      value={cardDetails.cvc}
                      onChange={(e) =>
                        setCardDetails((p) => ({ ...p, cvc: e.target.value }))
                      }
                      placeholder="842"
                      className="h-9 w-full rounded-md border border-[#dfd4c8] bg-white px-3 text-xs focus:border-[#b83a14] focus:outline-none"
                    />
                  </label>
                </div>
              )}

              {paymentMethod !== "card" && (
                <p className="mt-4 rounded-lg bg-[#fdfaf7] p-3 text-xs text-[#574c44]">
                  {paymentMethod === "cod"
                    ? "Pay with cash or card upon insured courier arrival."
                    : "You will be securely guided to authorize payment once you confirm your order."}
                </p>
              )}
            </section>

            {formError && (
              <p className="rounded-lg border border-[#f2c5b8] bg-[#fcf3ee] px-4 py-2.5 text-xs font-medium text-[#b83a14]">
                {formError}
              </p>
            )}
          </div>

          {/* Right Column: Sticky Order Summary */}
          <aside className="rounded-2xl border border-[#ece2d8] bg-white p-6 lg:sticky lg:top-[160px] lg:col-span-5">
            <h2 className="border-b border-[#efe5dc] pb-4 font-serif text-xl text-[#1e1e1e]">
              Order Summary ({items.length})
            </h2>

            <div className="max-h-80 divide-y divide-[#f2ebe3] overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.cartItemId} className="flex gap-3 py-3.5">
                  <div className="relative aspect-[3/4] w-14 shrink-0 overflow-hidden rounded-md bg-[#f5efe8]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[10px] font-medium tracking-[0.14em] text-[#8a7566] uppercase">
                      {item.designer}
                    </p>
                    <p className="line-clamp-1 font-serif text-sm text-[#1e1e1e]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6d6056]">
                      Size {item.size} · {item.colorName} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-[#1a1a1a]">
                    ${(item.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <div className="mt-4 border-t border-[#efe5dc] pt-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (AZA10)"
                  aria-label="Promo code"
                  className="h-9 flex-1 rounded-md border border-[#dfd4c8] px-3 text-xs focus:border-[#b83a14] focus:outline-none"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleApplyPromo}
                  className="h-9 rounded-md border-[#1e1a17] px-4 text-[11px] font-medium tracking-wider uppercase hover:bg-[#1e1a17] hover:text-white"
                >
                  Apply
                </Button>
              </div>
              {promoError && (
                <p className="mt-1.5 text-[11px] text-[#b83a14]">
                  {promoError}
                </p>
              )}
              {appliedPromo && (
                <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-[#2c5e3b]">
                  <Sparkles className="size-3" />
                  <span>Code {appliedPromo} applied (-10%)</span>
                </p>
              )}
            </div>

            {/* Totals Breakdown */}
            <div className="mt-4 space-y-2 border-t border-[#efe5dc] pt-4 text-xs">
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
              <div className="flex justify-between text-[#574c44]">
                <span>Shipping</span>
                <span>
                  {shippingFee === 0 ? (
                    <span className="font-medium text-[#2c5e3b]">
                      Complimentary
                    </span>
                  ) : (
                    `$${shippingFee}`
                  )}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#e8ddd2] pt-3 text-base font-semibold text-[#1a1a1a]">
                <span>Total</span>
                <span>${grandTotal.toLocaleString()}</span>
              </div>
            </div>

            <Button
              type="submit"
              className="mt-5 h-12 w-full rounded-full bg-[#1e1a17] text-xs font-medium tracking-[0.16em] text-white uppercase hover:bg-[#b83a14]"
            >
              Place Order · ${grandTotal.toLocaleString()}
            </Button>

            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#7a6b60]">
              <ShieldCheck className="size-3.5 text-[#2c5e3b]" />
              <span>SSL Encrypted · 100% Authentic Designer Couture</span>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
