import type { Metadata } from "next";

import { ProfilePortal } from "@/components/profile-portal";

export const metadata: Metadata = {
  title: "My Profile & Sign In | FashionTheme",
  description:
    "Sign in to your Taskco Couture profile to manage saved measurements, addresses, and orders.",
};

export default function ProfilePage() {
  return (
    <main className="flex flex-1 flex-col">
      <ProfilePortal />
    </main>
  );
}
