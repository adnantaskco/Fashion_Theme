import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

interface OccasionCard {
  name: string;
  image: string;
  href: string;
  objectPosition: string;
  gridClass: string;
}

const OCCASIONS: OccasionCard[] = [
  {
    name: "Wedding",
    image: "/categories/images (1).jpeg",
    href: "/products?occasion=Wedding",
    objectPosition: "50% 16%",
    gridClass:
      "col-span-2 aspect-[4/3] sm:aspect-[16/10] lg:col-span-4 lg:row-span-2 lg:aspect-auto",
  },
  {
    name: "Sangeet",
    image: "/occasions/sangeet.jpg",
    href: "/products?occasion=Sangeet",
    objectPosition: "50% 25%",
    gridClass:
      "col-span-2 aspect-[16/10] sm:col-span-1 lg:col-span-4 lg:row-span-1 lg:aspect-auto",
  },
  {
    name: "Reception & Cocktail",
    image: "/categories/cat-menswear-detail.jpg",
    href: "/products?occasion=Reception%20%26%20Cocktail",
    objectPosition: "50% 20%",
    gridClass:
      "col-span-2 aspect-[16/10] sm:col-span-1 lg:col-span-4 lg:row-span-1 lg:aspect-auto",
  },
  {
    name: "Mehendi",
    image: "/occasions/mehendi.jpg",
    href: "/products?occasion=Mehendi",
    objectPosition: "50% 25%",
    gridClass:
      "col-span-2 aspect-[16/10] sm:col-span-2 lg:col-span-4 lg:row-span-1 lg:aspect-auto",
  },
  {
    name: "Roka",
    image: "/occasions/roka.jpg",
    href: "/products?occasion=Roka",
    objectPosition: "50% 15%",
    gridClass:
      "col-span-1 aspect-[4/5] sm:aspect-square lg:col-span-2 lg:row-span-1 lg:aspect-auto",
  },
  {
    name: "Haldi",
    image: "/occasions/haldi.jpg",
    href: "/products?occasion=Haldi",
    objectPosition: "50% 15%",
    gridClass:
      "col-span-1 aspect-[4/5] sm:aspect-square lg:col-span-2 lg:row-span-1 lg:aspect-auto",
  },
];

export function ShopByOccasion() {
  return (
    <section
      aria-labelledby="shop-by-occasion-heading"
      className="w-full bg-white py-10 sm:py-14"
    >
      <div className="container mx-auto px-4 lg:px-8">
        <h2
          id="shop-by-occasion-heading"
          className="mb-6 font-serif text-[26px] font-normal tracking-tight text-[#222222] sm:text-[30px]"
        >
          Shop By Occasion
        </h2>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:h-[490px] lg:grid-cols-12 lg:grid-rows-2 xl:h-[540px]">
          {OCCASIONS.map((occasion) => (
            <Link
              key={occasion.name}
              href={occasion.href}
              className={cn(
                "group relative block overflow-hidden rounded-2xl bg-[#f3eee8]",
                occasion.gridClass
              )}
            >
              <Image
                src={occasion.image}
                alt={occasion.name}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 33vw"
                style={{ objectPosition: occasion.objectPosition }}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle bottom gradient scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              />

              <span className="absolute inset-x-3 bottom-4 text-center font-serif text-[16px] font-normal tracking-wide text-white drop-shadow-sm sm:text-[17px]">
                {occasion.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
