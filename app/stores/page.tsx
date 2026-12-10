import type { Metadata } from "next";

import { StoresLocator } from "@/components/stores-locator";

export const metadata: Metadata = {
  title: "Find a Store | FashionTheme",
  description:
    "Locate Taskco Couture flagship boutiques and book private bridal or groom styling appointments.",
};

export default function StoresPage() {
  return (
    <main className="flex flex-1 flex-col">
      <StoresLocator />
    </main>
  );
}
