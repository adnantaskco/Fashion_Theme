import { HeroSection } from "@/components/hero-section";
import { CategorySection } from "@/components/category-section";
import { DesignersSpotlight } from "@/components/designers-spotlight";
import { VideoSection } from "@/components/video-section";
import { ProductCarousel } from "@/components/product-carousel";
import { ShopByOccasion } from "@/components/shop-by-occasion";
import { GroomCarousel } from "@/components/groom-carousel";
import { KidsCarousel } from "@/components/kids-carousel";
import {
  GROOM_PRODUCTS,
  KIDS_BANNER,
  KIDS_PRODUCTS,
  TRENDING_PRODUCTS,
} from "@/lib/products";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <CategorySection />
      <DesignersSpotlight />
      <VideoSection />
      <ProductCarousel products={TRENDING_PRODUCTS} />
      <ShopByOccasion />
      <GroomCarousel products={GROOM_PRODUCTS} />
      <KidsCarousel products={KIDS_PRODUCTS} banner={KIDS_BANNER} />
    </main>
  );
}
