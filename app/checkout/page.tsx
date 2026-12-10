import * as React from "react";
import type { Metadata } from "next";

import { CheckoutView } from "@/components/checkout-view";

export const metadata: Metadata = {
  title: "Secure Checkout | FashionTheme",
  description:
    "Complete your Taskco Couture order with insured express courier or boutique pickup.",
};

export default function CheckoutPage() {
  return (
    <main className="flex flex-1 flex-col">
      <React.Suspense
        fallback={
          <div className="container mx-auto px-4 py-16 text-sm text-[#7a6b60] lg:px-8">
            Loading secure checkout...
          </div>
        }
      >
        <CheckoutView />
      </React.Suspense>
    </main>
  );
}
