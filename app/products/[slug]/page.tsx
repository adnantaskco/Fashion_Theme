import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductDetailView } from "@/components/product-detail-view";
import {
  ALL_PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/products";

export function generateStaticParams() {
  return ALL_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Piece Not Found | FashionTheme" };
  }
  return {
    title: `${product.designer} — ${product.title} | FashionTheme`,
    description:
      product.description ??
      `${product.designer} ${product.title} — luxury designer fashion.`,
  };
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <ProductDetailView product={product} relatedProducts={relatedProducts} />
  );
}

function ProductDetailFallback() {
  return (
    <div className="container mx-auto px-4 py-12 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="aspect-[3/4] animate-pulse rounded-2xl bg-[#f5efe8] lg:col-span-7" />
        <div className="space-y-4 lg:col-span-5">
          <div className="h-4 w-32 animate-pulse rounded bg-[#f5efe8]" />
          <div className="h-9 w-3/4 animate-pulse rounded bg-[#f5efe8]" />
          <div className="h-7 w-28 animate-pulse rounded bg-[#f5efe8]" />
          <div className="h-24 w-full animate-pulse rounded-xl bg-[#f5efe8]" />
          <div className="h-12 w-full animate-pulse rounded-full bg-[#f5efe8]" />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="flex flex-1 flex-col">
      <React.Suspense fallback={<ProductDetailFallback />}>
        <ProductDetailContent params={params} />
      </React.Suspense>
    </main>
  );
}
