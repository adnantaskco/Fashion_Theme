"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  LogOut,
  MapPin,
  Package,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  User,
} from "lucide-react";

import { useCart } from "@/components/cart-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UserProfileData {
  name: string;
  email: string;
  phone: string;
  address: string;
  measurements: {
    chest: string;
    waist: string;
    hip: string;
    height: string;
  };
}

const AUTH_STORAGE_KEY = "fashiontheme-profile-v1";
const EMPTY_USER: UserProfileData | null = null;

let authListeners: Array<() => void> = [];
let cachedAuthRaw: string | null = null;
let cachedUser: UserProfileData | null = EMPTY_USER;

function emitAuthChange() {
  for (const l of authListeners) l();
}

function subscribeAuth(listener: () => void) {
  authListeners = [...authListeners, listener];
  const handleStorage = (e: StorageEvent) => {
    if (e.key === AUTH_STORAGE_KEY) listener();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    authListeners = authListeners.filter((l) => l !== listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getAuthSnapshot(): UserProfileData | null {
  if (typeof window === "undefined") return EMPTY_USER;
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (raw === cachedAuthRaw) return cachedUser;
    cachedAuthRaw = raw;
    if (!raw) {
      cachedUser = EMPTY_USER;
      return cachedUser;
    }
    cachedUser = JSON.parse(raw) as UserProfileData;
    return cachedUser;
  } catch {
    return EMPTY_USER;
  }
}

function getAuthServerSnapshot(): UserProfileData | null {
  return EMPTY_USER;
}

function saveUserSession(user: UserProfileData | null) {
  if (user === null) {
    cachedAuthRaw = null;
    cachedUser = null;
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  } else {
    const raw = JSON.stringify(user);
    cachedAuthRaw = raw;
    cachedUser = user;
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, raw);
    } catch {
      // Ignore storage error
    }
  }
  emitAuthChange();
}

type ProfileTab = "details" | "orders" | "addresses";

export function ProfilePortal() {
  const user = React.useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    getAuthServerSnapshot
  );
  const { totalItems, openCart } = useCart();

  const [authMode, setAuthMode] = React.useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = React.useState(false);
  const [authForm, setAuthForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [authError, setAuthError] = React.useState("");

  const [activeTab, setActiveTab] = React.useState<ProfileTab>("details");
  const [savedNotice, setSavedNotice] = React.useState(false);
  const [draftProfile, setDraftProfile] = React.useState<UserProfileData | null>(
    null
  );

  const activeProfile = draftProfile ?? user;

  function handleAuthSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!authForm.email.trim() || !authForm.password.trim()) {
      setAuthError("Please enter your email and password.");
      return;
    }
    if (authMode === "register" && !authForm.name.trim()) {
      setAuthError("Please enter your full name.");
      return;
    }
    setAuthError("");

    const displayName =
      authForm.name.trim() ||
      authForm.email
        .split("@")[0]
        .replace(/[._-]+/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());

    const loggedInUser: UserProfileData = {
      name: displayName,
      email: authForm.email.trim(),
      phone: authForm.phone.trim() || "+88 01896 263647",
      address: "Level 9, Manama M S Tower, Gulshan-Badda Link Road, Dhaka 1212",
      measurements: {
        chest: '38"',
        waist: '31"',
        hip: '39"',
        height: "5'9\"",
      },
    };
    saveUserSession(loggedInUser);
    setDraftProfile(loggedInUser);
  }

  function handleDemoLogin() {
    const demoUser: UserProfileData = {
      name: "Aryan Chowdhury",
      email: "hello@taskco.io",
      phone: "+88 01896 263647",
      address: "Level 9, Manama M S Tower, Gulshan-Badda Link Road, Dhaka 1212",
      measurements: {
        chest: '39"',
        waist: '32"',
        hip: '40"',
        height: "5'10\"",
      },
    };
    saveUserSession(demoUser);
    setDraftProfile(demoUser);
  }

  function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!activeProfile) return;
    saveUserSession(activeProfile);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  }

  function handleSignOut() {
    setDraftProfile(null);
    saveUserSession(null);
  }

  if (!user || !activeProfile) {
    return (
      <div className="w-full bg-[#fdfaf7] py-10 sm:py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#ece2d8] bg-white shadow-sm lg:grid-cols-12">
            {/* Left Editorial Visual */}
            <div className="relative hidden min-h-[540px] lg:col-span-5 lg:block">
              <Image
                src="/hero/look-1.jpg"
                alt="Taskco Couture Membership"
                fill
                sizes="40vw"
                className="object-cover object-[50%_18%]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15"
              />
              <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                <p className="text-[10.5px] font-medium tracking-[0.22em] text-[#f4d1bf] uppercase">
                  Taskco Privé Access
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal leading-snug">
                  Bespoke Couture, Tailored to You
                </h2>
                <ul className="mt-4 space-y-2 text-xs text-white/85">
                  <li className="flex items-center gap-2">
                    <Sparkles className="size-3.5 text-[#f4d1bf]" />
                    <span>Save custom tailoring measurements across orders</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="size-3.5 text-[#f4d1bf]" />
                    <span>Track bespoke dispatch &amp; private appointments</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Sign In / Register Form */}
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-14">
              <div className="mx-auto w-full max-w-md">
                <p className="text-[11px] font-medium tracking-[0.22em] text-[#b83a14] uppercase">
                  Account Portal
                </p>
                <h1 className="mt-1.5 font-serif text-3xl font-normal text-[#1e1e1e]">
                  {authMode === "login"
                    ? "Sign In to Your Profile"
                    : "Create Your Atelier Account"}
                </h1>

                {/* Mode Switcher */}
                <div className="mt-6 grid grid-cols-2 rounded-lg border border-[#e6dcd2] bg-[#fdfaf7] p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("login");
                      setAuthError("");
                    }}
                    className={cn(
                      "cursor-pointer rounded-md py-2 text-xs font-medium tracking-wider uppercase transition-all",
                      authMode === "login"
                        ? "bg-[#1e1a17] text-white shadow-xs"
                        : "text-[#6d6056] hover:text-[#1a1a1a]"
                    )}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("register");
                      setAuthError("");
                    }}
                    className={cn(
                      "cursor-pointer rounded-md py-2 text-xs font-medium tracking-wider uppercase transition-all",
                      authMode === "register"
                        ? "bg-[#1e1a17] text-white shadow-xs"
                        : "text-[#6d6056] hover:text-[#1a1a1a]"
                    )}
                  >
                    Create Account
                  </button>
                </div>

                <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
                  {authMode === "register" && (
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-medium text-[#4a4038]">
                        Full Name
                      </span>
                      <input
                        type="text"
                        value={authForm.name}
                        onChange={(e) =>
                          setAuthForm((p) => ({ ...p, name: e.target.value }))
                        }
                        placeholder="e.g. Aryan Chowdhury"
                        className="h-10 w-full rounded-md border border-[#dfd4c8] px-3.5 text-sm focus:border-[#b83a14] focus:outline-none"
                      />
                    </label>
                  )}

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-[#4a4038]">
                      Email Address
                    </span>
                    <input
                      type="email"
                      value={authForm.email}
                      onChange={(e) =>
                        setAuthForm((p) => ({ ...p, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="h-10 w-full rounded-md border border-[#dfd4c8] px-3.5 text-sm focus:border-[#b83a14] focus:outline-none"
                    />
                  </label>

                  {authMode === "register" && (
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-medium text-[#4a4038]">
                        Phone / WhatsApp
                      </span>
                      <input
                        type="tel"
                        value={authForm.phone}
                        onChange={(e) =>
                          setAuthForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        placeholder="+88 01896 263647"
                        className="h-10 w-full rounded-md border border-[#dfd4c8] px-3.5 text-sm focus:border-[#b83a14] focus:outline-none"
                      />
                    </label>
                  )}

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-[#4a4038]">
                      Password
                    </span>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={authForm.password}
                        onChange={(e) =>
                          setAuthForm((p) => ({
                            ...p,
                            password: e.target.value,
                          }))
                        }
                        placeholder="Enter password"
                        className="h-10 w-full rounded-md border border-[#dfd4c8] pr-10 pl-3.5 text-sm focus:border-[#b83a14] focus:outline-none"
                      />
                      <button
                        type="button"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-[#7a6b60] hover:text-[#1a1a1a]"
                      >
                        {showPassword ? (
                          <EyeOff className="size-4" />
                        ) : (
                          <Eye className="size-4" />
                        )}
                      </button>
                    </div>
                  </label>

                  {authError && (
                    <p className="text-xs font-medium text-[#b83a14]">
                      {authError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    className="h-11 w-full rounded-full bg-[#1e1a17] text-xs font-medium tracking-[0.16em] text-white uppercase hover:bg-[#b83a14]"
                  >
                    {authMode === "login" ? "Sign In" : "Create Account"}
                  </Button>
                </form>

                <div className="mt-5 border-t border-[#efe5dc] pt-5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleDemoLogin}
                    className="h-10 w-full rounded-full border-[#dfd4c8] text-xs font-medium tracking-wider text-[#4a4038] uppercase hover:border-[#b83a14] hover:bg-[#fcf3ee] hover:text-[#b83a14]"
                  >
                    Quick Demo Sign In (Taskco Member)
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const initials = activeProfile.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="w-full bg-white py-10 sm:py-14">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Logged-In Member Header */}
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#ece2d8] bg-[#fdfaf7] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#b83a14] font-serif text-xl text-white">
              {initials || "TC"}
            </div>
            <div>
              <span className="inline-block rounded-full bg-[#fcf3ee] px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-[#b83a14] uppercase">
                Taskco Privé Member
              </span>
              <h1 className="mt-1 font-serif text-2xl text-[#1e1e1e] sm:text-3xl">
                {activeProfile.name}
              </h1>
              <p className="text-xs text-[#6d6056]">
                {activeProfile.email} · {activeProfile.phone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={openCart}
              className="h-9 gap-2 rounded-full border-[#dfd4c8] bg-white px-4 text-xs"
            >
              <ShoppingBag className="size-3.5 text-[#b83a14]" />
              <span>Shopping Bag ({totalItems})</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleSignOut}
              className="h-9 gap-1.5 rounded-full border-[#dfd4c8] bg-white px-4 text-xs text-[#574c44] hover:border-[#b83a14] hover:text-[#b83a14]"
            >
              <LogOut className="size-3.5" />
              <span>Sign Out</span>
            </Button>
          </div>
        </div>

        {/* Profile Navigation Tabs */}
        <div className="mt-8 flex gap-2 border-b border-[#ece2d8] pb-3">
          {(
            [
              ["details", "Profile & Measurements", User],
              ["orders", "Orders & Returns", Package],
              ["addresses", "Saved Addresses", MapPin],
            ] as const
          ).map(([tabId, label, Icon]) => {
            const isActive = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => setActiveTab(tabId)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all",
                  isActive
                    ? "bg-[#1e1a17] text-white"
                    : "bg-[#f6f1eb] text-[#574c44] hover:bg-[#ebe1d6]"
                )}
              >
                <Icon className="size-3.5" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="mt-8">
          {activeTab === "details" && (
            <form
              onSubmit={handleSaveProfile}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              <div className="rounded-2xl border border-[#ece2d8] bg-white p-6 lg:col-span-6">
                <h2 className="font-serif text-xl text-[#1e1e1e]">
                  Account Details
                </h2>
                <div className="mt-4 space-y-4">
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-[#574c44]">
                      Full Name
                    </span>
                    <input
                      type="text"
                      value={activeProfile.name}
                      onChange={(e) =>
                        setDraftProfile({
                          ...activeProfile,
                          name: e.target.value,
                        })
                      }
                      className="h-10 w-full rounded-md border border-[#dfd4c8] px-3 text-sm focus:border-[#b83a14] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-[#574c44]">
                      Email
                    </span>
                    <input
                      type="email"
                      value={activeProfile.email}
                      onChange={(e) =>
                        setDraftProfile({
                          ...activeProfile,
                          email: e.target.value,
                        })
                      }
                      className="h-10 w-full rounded-md border border-[#dfd4c8] px-3 text-sm focus:border-[#b83a14] focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-[#574c44]">
                      Phone / WhatsApp
                    </span>
                    <input
                      type="tel"
                      value={activeProfile.phone}
                      onChange={(e) =>
                        setDraftProfile({
                          ...activeProfile,
                          phone: e.target.value,
                        })
                      }
                      className="h-10 w-full rounded-md border border-[#dfd4c8] px-3 text-sm focus:border-[#b83a14] focus:outline-none"
                    />
                  </label>
                </div>
              </div>

              <div className="rounded-2xl border border-[#ece2d8] bg-[#fdfaf7] p-6 lg:col-span-6">
                <div className="flex items-center gap-2">
                  <Ruler className="size-4 text-[#b83a14]" />
                  <h2 className="font-serif text-xl text-[#1e1e1e]">
                    Saved Bespoke Measurements
                  </h2>
                </div>
                <p className="mt-1 text-xs text-[#6d6056]">
                  Used automatically when you select &ldquo;Custom&rdquo;
                  tailoring on any couture piece.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  {(
                    [
                      ["chest", "Chest / Bust"],
                      ["waist", "Waist"],
                      ["hip", "Hip"],
                      ["height", "Height"],
                    ] as const
                  ).map(([key, label]) => (
                    <label key={key} className="block">
                      <span className="mb-1 block text-xs font-medium text-[#574c44]">
                        {label}
                      </span>
                      <input
                        type="text"
                        value={activeProfile.measurements[key]}
                        onChange={(e) =>
                          setDraftProfile({
                            ...activeProfile,
                            measurements: {
                              ...activeProfile.measurements,
                              [key]: e.target.value,
                            },
                          })
                        }
                        className="h-10 w-full rounded-md border border-[#dfd4c8] bg-white px-3 text-sm focus:border-[#b83a14] focus:outline-none"
                      />
                    </label>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <Button
                    type="submit"
                    className="h-10 rounded-full bg-[#1e1a17] px-6 text-xs tracking-wider text-white uppercase hover:bg-[#b83a14]"
                  >
                    Save Profile
                  </Button>
                  {savedNotice && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2c5e3b]">
                      <CheckCircle2 className="size-4" />
                      Saved
                    </span>
                  )}
                </div>
              </div>
            </form>
          )}

          {activeTab === "orders" && (
            <div className="rounded-2xl border border-[#ece2d8] bg-[#fdfaf7] p-8 text-center">
              <Package className="mx-auto size-8 text-[#b83a14]" />
              <h2 className="mt-3 font-serif text-2xl text-[#1e1e1e]">
                Your Couture Orders
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#6d6056]">
                Once you complete checkout from your Shopping Bag, your active
                tailoring status and tracking updates will appear here.
              </p>
              <Link
                href="/products"
                className="mt-5 inline-flex h-10 items-center rounded-full bg-[#1e1a17] px-6 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#b83a14]"
              >
                Browse Collections
              </Link>
            </div>
          )}

          {activeTab === "addresses" && (
            <div className="max-w-xl rounded-2xl border border-[#ece2d8] bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#fcf3ee] px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#b83a14] uppercase">
                  Default Address
                </span>
              </div>
              <p className="mt-3 font-serif text-lg text-[#1e1e1e]">
                {activeProfile.name}
              </p>
              <textarea
                rows={3}
                value={activeProfile.address}
                onChange={(e) =>
                  setDraftProfile({
                    ...activeProfile,
                    address: e.target.value,
                  })
                }
                aria-label="Default delivery address"
                className="mt-2 w-full rounded-md border border-[#dfd4c8] p-3 text-xs leading-relaxed text-[#4a4038] focus:border-[#b83a14] focus:outline-none"
              />
              <Button
                type="button"
                onClick={handleSaveProfile}
                className="mt-3 h-9 rounded-full bg-[#1e1a17] px-5 text-[11px] tracking-wider text-white uppercase hover:bg-[#b83a14]"
              >
                Update Address
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
