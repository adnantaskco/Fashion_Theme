import Link from "next/link";
import { Star } from "lucide-react";

const ABOUT_LINKS = [
  { label: "About Taskco Digital", href: "https://taskco.io", external: true },
  { label: "Careers", href: "#careers" },
  { label: "In Store Events", href: "#events" },
  { label: "Contact Us", href: "#contact" },
  { label: "Important Information", href: "#important-info" },
];

const BUYING_GUIDE_LINKS = [
  { label: "Gift Card", href: "#gift-card" },
  { label: "Gift Card T&C", href: "#gift-card-tc" },
  { label: "Store Credit T&C", href: "#store-credit-tc" },
  { label: "Taskco Advantage", href: "#advantage" },
  { label: "Coupon Code & Offers T&C", href: "#coupons-tc" },
  { label: "FAQs", href: "#faqs" },
  { label: "Cancellations, Returns & Exchanges", href: "#returns" },
  { label: "Shipping & Delivery", href: "#shipping" },
  { label: "Payment Options", href: "#payment-options" },
  { label: "Give Us Feedback", href: "#feedback" },
  { label: "Order Customization", href: "#customization" },
  { label: "Celebrity Style", href: "#celebrity-style" },
];

const ACCOUNT_LINKS = [
  { label: "Orders & Returns", href: "/profile" },
  { label: "Account Details", href: "/profile" },
  { label: "Store Wallet", href: "/profile" },
  { label: "Addresses", href: "/profile" },
  { label: "Reward Cash", href: "/profile" },
];

const POLICY_LINKS = [
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Security & Privacy", href: "#privacy" },
  { label: "Purchase Order Policy", href: "#po-policy" },
];

const RATINGS = [
  { score: "4.7", platform: "Apple Store" },
  { score: "4.6", platform: "Google Play" },
  { score: "4.5", platform: "Trustpilot" },
];

function QrCodeGraphic() {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-label="Scan QR code to download app"
      className="size-28 text-[#111111]"
      fill="currentColor"
    >
      {/* Top-left finder */}
      <path d="M6 6h26v26H6V6Zm4 4v18h18V10H10Zm4 4h10v10H14V14Z" />
      {/* Top-right finder */}
      <path d="M68 6h26v26H68V6Zm4 4v18h18V10H72Zm4 4h10v10H76V14Z" />
      {/* Bottom-left finder */}
      <path d="M6 68h26v26H6V68Zm4 4v18h18V72H10Zm4 4h10v10H14V76Z" />
      {/* Data matrix modules */}
      <rect x="38" y="6" width="5" height="5" />
      <rect x="48" y="6" width="5" height="5" />
      <rect x="58" y="6" width="5" height="5" />
      <rect x="38" y="16" width="10" height="5" />
      <rect x="53" y="16" width="10" height="5" />
      <rect x="43" y="26" width="5" height="6" />
      <rect x="53" y="26" width="10" height="5" />
      <rect x="6" y="38" width="5" height="5" />
      <rect x="16" y="38" width="10" height="5" />
      <rect x="31" y="38" width="6" height="10" />
      <rect x="42" y="38" width="10" height="5" />
      <rect x="57" y="38" width="5" height="10" />
      <rect x="68" y="38" width="10" height="5" />
      <rect x="83" y="38" width="11" height="5" />
      <rect x="11" y="48" width="10" height="5" />
      <rect x="26" y="48" width="5" height="5" />
      <rect x="42" y="48" width="10" height="10" />
      <rect x="67" y="48" width="6" height="5" />
      <rect x="78" y="48" width="11" height="10" />
      <rect x="6" y="58" width="10" height="5" />
      <rect x="21" y="58" width="10" height="5" />
      <rect x="36" y="58" width="5" height="5" />
      <rect x="57" y="58" width="10" height="5" />
      <rect x="72" y="58" width="5" height="5" />
      <rect x="89" y="58" width="5" height="5" />
      <rect x="38" y="68" width="10" height="5" />
      <rect x="53" y="68" width="5" height="10" />
      <rect x="63" y="68" width="10" height="5" />
      <rect x="78" y="68" width="5" height="10" />
      <rect x="88" y="68" width="6" height="5" />
      <rect x="38" y="78" width="5" height="10" />
      <rect x="48" y="83" width="10" height="5" />
      <rect x="63" y="78" width="10" height="10" />
      <rect x="83" y="78" width="11" height="5" />
      <rect x="38" y="89" width="6" height="5" />
      <rect x="53" y="89" width="10" height="5" />
      <rect x="73" y="89" width="10" height="5" />
      <rect x="89" y="89" width="5" height="5" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="w-full border-t border-[#ececec] bg-white pt-12 pb-10 text-[#333333]">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Top 5-Column Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* Column 1: Brand + About */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="mb-4 inline-flex flex-col leading-none"
              aria-label="Taskco Digital Fashion"
            >
              <span className="text-[28px] font-light tracking-tight text-[#b83a14]">
                taskco
              </span>
              <span className="mt-0.5 text-[9.5px] font-medium tracking-[0.26em] text-[#7a6b60] uppercase">
                Digital
              </span>
            </Link>

            <ul className="mt-2 space-y-2.5 text-[12.5px] text-[#4a4a4a]">
              {ABOUT_LINKS.map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#b83a14]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-[#b83a14]"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Buying Guide */}
          <div className="lg:col-span-3">
            <h3 className="mb-3.5 text-[12px] font-semibold tracking-[0.04em] text-[#1a1a1a] uppercase">
              Buying Guide
            </h3>
            <ul className="space-y-2.5 text-[12.5px] text-[#4a4a4a]">
              {BUYING_GUIDE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#b83a14]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Account + Policies */}
          <div className="lg:col-span-2">
            <h3 className="mb-3.5 text-[12px] font-semibold tracking-[0.04em] text-[#1a1a1a] uppercase">
              Account
            </h3>
            <ul className="space-y-2.5 text-[12.5px] text-[#4a4a4a]">
              {ACCOUNT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#b83a14]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-7 mb-3.5 text-[12px] font-semibold tracking-[0.04em] text-[#1a1a1a] uppercase">
              Policies
            </h3>
            <ul className="space-y-2.5 text-[12.5px] text-[#4a4a4a]">
              {POLICY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#b83a14]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us (Taskco Digital Details) + Follow Us */}
          <div className="lg:col-span-2">
            <h3 className="mb-3.5 text-[12px] font-semibold tracking-[0.04em] text-[#1a1a1a] uppercase">
              Contact Us
            </h3>
            <div className="space-y-2 text-[12.5px] text-[#4a4a4a]">
              <p>
                <Link
                  href="/stores"
                  className="transition-colors hover:text-[#b83a14]"
                >
                  Store Locator
                </Link>
              </p>
              <p className="leading-relaxed">
                Level 9, Manama M S Tower, Gulshan-Badda Link Road, Dhaka 1212
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+8801896263647"
                  className="transition-colors hover:text-[#b83a14]"
                >
                  +88 01896 263647
                </a>
              </p>
              <p className="text-[12px] text-[#666666]">
                (Sun–Thu 10am–6pm BST)
              </p>
              <p>
                WhatsApp:{" "}
                <a
                  href="https://wa.me/8801896263647"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#b83a14]"
                >
                  +88 01896 263647
                </a>
              </p>
              <p>
                <a
                  href="mailto:hello@taskco.io"
                  className="transition-colors hover:text-[#b83a14]"
                >
                  hello@taskco.io
                </a>
              </p>
              <p>
                <a
                  href="https://taskco.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#b83a14] hover:underline"
                >
                  taskco.io
                </a>
              </p>
            </div>

            <h3 className="mt-6 mb-3 text-[12px] font-semibold tracking-[0.04em] text-[#1a1a1a] uppercase">
              Follow Us
            </h3>
            <div className="flex flex-wrap items-center gap-3 text-[#222222]">
              <a
                href="https://taskco.io"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="transition-colors hover:text-[#b83a14]"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://taskco.io"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Threads"
                className="transition-colors hover:text-[#b83a14]"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M19 12a7 7 0 1 1-2.2-5.1M15.5 11.5c0-2-1.3-3.2-3.3-3.2-2.1 0-3.5 1.5-3.5 3.7 0 2.3 1.4 3.7 3.5 3.7 1.8 0 3.3-1 3.3-3.2v-1Z" strokeLinecap="round" />
                </svg>
              </a>
              <a
                href="https://taskco.io"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition-colors hover:text-[#b83a14]"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                  <path d="M12 2a10 10 0 0 0-1.56 19.88v-6.98H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.9h-2.33v6.98A10 10 0 0 0 12 2Z" />
                </svg>
              </a>
              <a
                href="https://taskco.io"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="text-[13px] font-semibold leading-none transition-colors hover:text-[#b83a14]"
              >
                𝕏
              </a>
              <a
                href="https://taskco.io"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition-colors hover:text-[#b83a14]"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M8 11v5M8 8v.01M12 16v-5m0 2a2 2 0 0 1 4 0v3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="https://taskco.io"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="transition-colors hover:text-[#b83a14]"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M10.5 17.5 12 11m-2 2.2a3.3 3.3 0 1 1 5.1 1.3c-.6.4-1.4.4-2-.1" strokeLinecap="round" />
                </svg>
              </a>
              <a
                href="https://taskco.io"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Reviews"
                className="transition-colors hover:text-[#b83a14]"
              >
                <Star className="size-4 fill-current" />
              </a>
              <a
                href="https://taskco.io"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="transition-colors hover:text-[#b83a14]"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
                  <path d="M16.6 5.8A4.2 4.2 0 0 1 15 2.5h-2.8v12.2a2.5 2.5 0 1 1-1.8-2.4V9.4a5.3 5.3 0 1 0 4.6 5.3V8.4a6.9 6.9 0 0 0 4 1.3V7a4.2 4.2 0 0 1-2.4-1.2Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 5: App Download, QR & Customer Ratings */}
          <div className="flex flex-col items-start lg:col-span-3 lg:items-center">
            <h3 className="mb-3.5 text-center text-[12px] font-semibold tracking-[0.04em] text-[#1a1a1a] uppercase">
              Download The Taskco App
            </h3>

            <div className="rounded-md border border-[#efefef] bg-white p-2">
              <QrCodeGraphic />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <a
                href="https://taskco.io"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-md border border-[#d4d4d4] bg-white px-3 text-left transition-colors hover:border-[#1a1a1a]"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-4 text-[#111111]"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.53 2.72-1.3" />
                </svg>
                <div className="leading-tight">
                  <div className="text-[8px] text-[#555555]">Download on the</div>
                  <div className="text-[11px] font-semibold text-[#111111]">
                    App Store
                  </div>
                </div>
              </a>

              <a
                href="https://taskco.io"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-2 rounded-md border border-[#d4d4d4] bg-white px-3 text-left transition-colors hover:border-[#1a1a1a]"
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-4"
                  fill="none"
                >
                  <path d="M4 3.2v17.6c0 .5.6.8 1 .5l10.2-8.8L5 2.7c-.4-.3-1 0-1 .5Z" fill="#32BBFF" />
                  <path d="m15.2 12.5 3.6-3.1-3.3-1.9-4.5 3.9 4.2 1.1Z" fill="#FFCE00" />
                  <path d="m5 20.7 10.2-8.2-4.2-1.1L5 20.7Z" fill="#F14336" />
                  <path d="m15.2 12.5 3.6 3.1-3.3 1.9-10.5 3.2 10.2-8.2Z" fill="#00D26A" />
                </svg>
                <div className="leading-tight">
                  <div className="text-[7.5px] text-[#555555] uppercase">
                    Get it on
                  </div>
                  <div className="text-[11px] font-semibold text-[#111111]">
                    Google Play
                  </div>
                </div>
              </a>
            </div>

            <div className="mt-6 w-full max-w-[230px]">
              <h4 className="mb-2.5 text-center text-[11px] font-semibold tracking-[0.04em] text-[#1a1a1a] uppercase">
                How Our Customers Rate Us
              </h4>
              <div className="space-y-1.5">
                {RATINGS.map((rating) => (
                  <div
                    key={rating.platform}
                    className="flex items-center justify-between gap-2 text-[11.5px] text-[#444444]"
                  >
                    <div className="flex items-center gap-0.5 text-[#f5b400]">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="size-3.5 fill-[#f5b400] text-[#f5b400]"
                        />
                      ))}
                    </div>
                    <span className="font-semibold text-[#1a1a1a]">
                      {rating.score}
                    </span>
                    <span className="min-w-[68px] text-right text-[#555555]">
                      {rating.platform}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Secure Payment Section */}
        <div className="mt-10 border-t border-[#e5e5e5] pt-8 text-center">
          <p className="text-[11.5px] font-semibold tracking-[0.12em] text-[#222222] uppercase">
            Completely Safe And Secure Payment Method
          </p>
          <p className="mt-1.5 text-[12px] text-[#555555]">
            We accept payments via Net Banking, all major credit cards, and Cash
            on Delivery (COD).
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-6">
            <span className="text-[17px] font-extrabold tracking-tight text-[#1a1f71] italic">
              VISA
            </span>

            <div className="flex items-center gap-1.5">
              <div className="relative flex items-center">
                <span className="size-5 rounded-full bg-[#eb001b]" />
                <span className="-ml-2 size-5 rounded-full bg-[#f79e1b]/90" />
              </div>
              <span className="text-[12px] font-medium text-[#222222]">
                mastercard
              </span>
            </div>

            <span className="rounded-xs bg-[#2e77bc] px-2 py-1 text-[9.5px] font-bold tracking-wider text-white uppercase">
              AMEX
            </span>

            <span className="text-[15px] font-bold tracking-tight text-[#003087] italic">
              Pay<span className="text-[#0079c1]">Pal</span>
            </span>
          </div>

          <p className="mt-6 text-[11px] text-[#888888]">
            &copy; 2026 Taskco Digital (taskco.io). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
