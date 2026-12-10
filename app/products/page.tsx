import * as React from "react";
import type { Metadata } from "next";

import { ProductsCatalog } from "@/components/products-catalog";
import { ALL_PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collections | FashionTheme",
  description:
    "Browse curated Indian couture, bridal lehengas, sarees, groom sherwanis, and kids festive wear.",
};

export default function ProductsPage() {
  return (
    <main className="flex flex-1 flex-col">
      <React.Suspense
        fallback={
          <div className="container mx-auto px-4 py-16 text-sm text-[#7a6b60] lg:px-8">
            Loading collections...
          </div>
        }
      >
        <ProductsCatalog products={ALL_PRODUCTS} />
      </React.Suspense>
    </main>
  );
}
