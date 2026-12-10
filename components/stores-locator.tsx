"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Navigation,
  Phone,
  Search,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface StoreLocation {
  id: string;
  city: string;
  country: string;
  name: string;
  badge?: string;
  address: string;
  hours: string;
  phone: string;
  email: string;
  image: string;
  services: string[];
  mapUrl: string;
}

const STORES: StoreLocation[] = [
  {
    id: "dhaka-flagship",
    city: "Dhaka",
    country: "Bangladesh",
    name: "Taskco Couture Flagship Atelier",
    badge: "Flagship",
    address: "Level 9, Manama M S Tower, Gulshan-Badda Link Road, Dhaka 1212",
    hours: "Sun – Thu · 10:00 AM – 6:00 PM BST",
    phone: "+88 01896 263647",
    email: "hello@taskco.io",
    image: "/hero/look-1.jpg",
    services: [
      "Bridal Lounge",
      "Groom Bespoke Tailoring",
      "Private Styling",
      "Alterations",
    ],
    mapUrl:
      "https://maps.google.com/?q=Manama+M+S+Tower+Gulshan+Badda+Link+Road+Dhaka+1212",
  },
  {
    id: "mumbai-bandra",
    city: "Mumbai",
    country: "India",
    name: "Bandra Heritage Couture House",
    badge: "Bridal Suite",
    address: "21 Pali Hill Road, Bandra West, Mumbai 400050",
    hours: "Daily · 11:00 AM – 8:30 PM IST",
    phone: "+91 22 4092 8810",
    email: "hello@taskco.io",
    image: "/hero/look-2.jpg",
    services: ["Bridal Appointments", "Celebrity Styling", "Trunk Shows"],
    mapUrl: "https://maps.google.com/?q=Pali+Hill+Bandra+West+Mumbai",
  },
  {
    id: "delhi-mehrauli",
    city: "New Delhi",
    country: "India",
    name: "Mehrauli Sandstone Palace Boutique",
    badge: "Groom Atelier",
    address: "One Style Mile, Kalka Das Marg, Mehrauli, New Delhi 110030",
    hours: "Daily · 11:00 AM – 8:00 PM IST",
    phone: "+91 11 4108 6620",
    email: "hello@taskco.io",
    image: "/groom/groom-safa-sherwani.jpg",
    services: ["Groom Lounge", "Heritage Lehengas", "Custom Embroidery"],
    mapUrl: "https://maps.google.com/?q=Mehrauli+New+Delhi",
  },
  {
    id: "london-mayfair",
    city: "London",
    country: "United Kingdom",
    name: "Mayfair Couture Salon",
    badge: "International",
    address: "42 Mount Street, Mayfair, London W1K 2TH",
    hours: "Mon – Sat · 10:30 AM – 7:00 PM GMT",
    phone: "+44 20 7946 0821",
    email: "hello@taskco.io",
    image: "/hero/look-4.jpg",
    services: ["Private Viewing", "Bespoke Measurements", "Express Courier"],
    mapUrl: "https://maps.google.com/?q=Mount+Street+Mayfair+London",
  },
  {
    id: "dubai-difc",
    city: "Dubai",
    country: "UAE",
    name: "DIFC Gate Village Atelier",
    address: "Gate Village Building 4, DIFC, Dubai, United Arab Emirates",
    hours: "Daily · 10:00 AM – 9:00 PM GST",
    phone: "+971 4 388 1920",
    email: "hello@taskco.io",
    image: "/categories/cat-saree.jpg",
    services: ["Bridal & Trousseau", "Evening Couture", "VIP Concierge"],
    mapUrl: "https://maps.google.com/?q=DIFC+Gate+Village+Dubai",
  },
];

const CITIES = ["All Cities", "Dhaka", "Mumbai", "New Delhi", "London", "Dubai"];

export function StoresLocator() {
  const [selectedCity, setSelectedCity] = React.useState("All Cities");
  const [query, setQuery] = React.useState("");
  const [bookingStore, setBookingStore] = React.useState<StoreLocation | null>(
    null
  );
  const [bookingSubmitted, setBookingSubmitted] = React.useState(false);
  const [formState, setFormState] = React.useState({
    name: "",
    phone: "",
    date: "",
    focus: "Bridal Couture",
  });

  const filteredStores = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return STORES.filter((store) => {
      if (selectedCity !== "All Cities" && store.city !== selectedCity) {
        return false;
      }
      if (!q) return true;
      return [store.city, store.country, store.name, store.address]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [selectedCity, query]);

  function openBookingModal(store: StoreLocation) {
    setBookingStore(store);
    setBookingSubmitted(false);
  }

  function handleBookingSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBookingSubmitted(true);
  }

  return (
    <div className="w-full bg-white py-10 sm:py-14">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#ece2d8] pb-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex items-center gap-2 text-[11.5px] text-[#8a7c71]"
          >
            <Link href="/" className="hover:text-[#b83a14]">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#1a1a1a]">Find a Store</span>
          </nav>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#b83a14] uppercase">
                <Sparkles className="size-3.5" />
                <span>Flagship Boutiques &amp; Ateliers</span>
              </div>
              <h1 className="font-serif text-3xl font-normal tracking-tight text-[#1e1e1e] sm:text-4xl">
                Visit Our Couture Stores
              </h1>
              <p className="mt-2 max-w-xl text-sm text-[#6d6056]">
                Experience bespoke bridal &amp; groom fittings, private styling
                consultations, and curated designer edits in person.
              </p>
            </div>

            <span className="font-mono text-xs tracking-widest text-[#7a6b60] uppercase">
              {filteredStores.length} Boutiques Worldwide
            </span>
          </div>
        </div>

        {/* City Filter & Search */}
        <div className="my-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-2">
            {CITIES.map((city) => {
              const isActive = city === selectedCity;
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={cn(
                    "cursor-pointer rounded-full px-4 py-1.5 text-xs tracking-wide transition-all",
                    isActive
                      ? "bg-[#1e1a17] font-medium text-white"
                      : "bg-[#f6f1eb] text-[#574c44] hover:bg-[#ebe1d6]"
                  )}
                >
                  {city}
                </button>
              );
            })}
          </div>

          <div className="flex w-full max-w-sm items-center rounded-md border border-[#e6dcd2] bg-[#fcfaf8] px-3 py-2">
            <Search className="size-4 shrink-0 text-[#7a6b60]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search city or boutique..."
              aria-label="Search store locations"
              className="w-full bg-transparent px-2.5 text-xs text-[#1a1a1a] placeholder:text-[#8c7e73] focus:outline-none sm:text-[13px]"
            />
          </div>
        </div>

        {/* Boutiques Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredStores.map((store) => (
            <article
              key={store.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#ece2d8] bg-[#fdfaf7]/70 transition-shadow hover:shadow-lg sm:flex-row"
            >
              {/* Boutique Visual */}
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#efe5dc] sm:aspect-auto sm:w-52">
                <Image
                  src={store.image}
                  alt={store.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 220px"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                {store.badge && (
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.14em] text-[#b83a14] uppercase backdrop-blur-sm">
                    {store.badge}
                  </span>
                )}
              </div>

              {/* Boutique Info */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.16em] text-[#8a7566] uppercase">
                    {store.city}, {store.country}
                  </p>
                  <h2 className="mt-1 font-serif text-xl text-[#1e1e1e]">
                    {store.name}
                  </h2>

                  <div className="mt-3 space-y-1.5 text-xs text-[#574c44]">
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 size-3.5 shrink-0 text-[#b83a14]" />
                      <span>{store.address}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="size-3.5 shrink-0 text-[#b83a14]" />
                      <span>{store.hours}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="size-3.5 shrink-0 text-[#b83a14]" />
                      <a
                        href={`tel:${store.phone.replace(/\s+/g, "")}`}
                        className="hover:text-[#b83a14] hover:underline"
                      >
                        {store.phone}
                      </a>
                    </p>
                  </div>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {store.services.map((service) => (
                      <span
                        key={service}
                        className="rounded-full border border-[#e6dcd2] bg-white px-2.5 py-0.5 text-[10.5px] text-[#574c44]"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
                  <Button
                    type="button"
                    onClick={() => openBookingModal(store)}
                    className="h-9 gap-1.5 rounded-full bg-[#1e1a17] px-4 text-[11px] font-medium tracking-wider text-white uppercase hover:bg-[#b83a14]"
                  >
                    <Calendar className="size-3.5" />
                    <span>Book Appointment</span>
                  </Button>

                  <a
                    href={store.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#dfd4c8] bg-white px-4 text-[11px] font-medium tracking-wider text-[#222222] uppercase transition-colors hover:border-[#1e1a17]"
                  >
                    <Navigation className="size-3.5" />
                    <span>Directions</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Private Styling Appointment Modal */}
      {bookingStore && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Book Boutique Appointment"
          onClick={() => setBookingStore(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-[#ece2d8] pb-3">
              <div>
                <p className="text-[10.5px] font-medium tracking-[0.18em] text-[#b83a14] uppercase">
                  Private Styling Appointment
                </p>
                <h3 className="mt-0.5 font-serif text-xl text-[#1e1e1e]">
                  {bookingStore.name}
                </h3>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="Close appointment modal"
                onClick={() => setBookingStore(null)}
              >
                <X className="size-4" />
              </Button>
            </div>

            {bookingSubmitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto size-11 text-[#2c5e3b]" />
                <h4 className="mt-3 font-serif text-xl text-[#1e1e1e]">
                  Appointment Confirmed
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#6d6056]">
                  Our senior stylist at {bookingStore.city} will reach out
                  shortly to finalize your private viewing for{" "}
                  <strong className="text-[#1a1a1a]">{formState.focus}</strong>.
                </p>
                <Button
                  type="button"
                  onClick={() => setBookingStore(null)}
                  className="mt-5 h-9 rounded-full bg-[#1e1a17] px-6 text-xs tracking-wider text-white uppercase hover:bg-[#b83a14]"
                >
                  Done
                </Button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="mt-4 space-y-3.5">
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[#4a4038]">
                    Full Name
                  </span>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Enter your name"
                    className="h-9 w-full rounded-md border border-[#dfd4c8] px-3 text-xs focus:border-[#b83a14] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[#4a4038]">
                    Phone / WhatsApp
                  </span>
                  <input
                    required
                    type="tel"
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+88 01..."
                    className="h-9 w-full rounded-md border border-[#dfd4c8] px-3 text-xs focus:border-[#b83a14] focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-[#4a4038]">
                      Preferred Date
                    </span>
                    <input
                      required
                      type="date"
                      value={formState.date}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, date: e.target.value }))
                      }
                      className="h-9 w-full rounded-md border border-[#dfd4c8] px-2.5 text-xs focus:border-[#b83a14] focus:outline-none"
                    />
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-[#4a4038]">
                      Consultation Focus
                    </span>
                    <select
                      value={formState.focus}
                      onChange={(e) =>
                        setFormState((p) => ({ ...p, focus: e.target.value }))
                      }
                      className="h-9 w-full rounded-md border border-[#dfd4c8] bg-white px-2.5 text-xs focus:border-[#b83a14] focus:outline-none"
                    >
                      <option>Bridal Couture</option>
                      <option>Groom Sherwani</option>
                      <option>Kids Festive</option>
                      <option>Bespoke Alterations</option>
                    </select>
                  </label>
                </div>

                <Button
                  type="submit"
                  className="mt-2 h-10 w-full rounded-full bg-[#1e1a17] text-xs font-medium tracking-[0.14em] text-white uppercase hover:bg-[#b83a14]"
                >
                  Confirm Appointment
                </Button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
