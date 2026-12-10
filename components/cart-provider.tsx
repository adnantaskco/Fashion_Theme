"use client";

import * as React from "react";

export interface CartCustomMeasurements {
  chest: string;
  waist: string;
  hip: string;
  length: string;
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  slug: string;
  designer: string;
  title: string;
  price: number;
  originalPrice?: number;
  image: string;
  size: string;
  colorName: string;
  colorHex: string;
  deliveryNote: string;
  quantity: number;
  customMeasurements?: CartCustomMeasurements;
}

export type NewCartItemInput = Omit<CartItem, "cartItemId" | "quantity"> & {
  quantity?: number;
};

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  subtotal: number;
  totalSavings: number;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: NewCartItemInput) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  removeItem: (cartItemId: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "fashiontheme-cart-v1";
const EMPTY_ITEMS: CartItem[] = [];

let listeners: Array<() => void> = [];
let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY_ITEMS;

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners = [...listeners, listener];
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_ITEMS;
      return cachedItems;
    }
    const parsed = JSON.parse(raw);
    cachedItems = Array.isArray(parsed) ? (parsed as CartItem[]) : EMPTY_ITEMS;
    return cachedItems;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

function writeItems(next: CartItem[]) {
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedItems = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors
  }
  emitChange();
}

const CartContext = React.createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
  const [isOpen, setIsOpen] = React.useState(false);

  const openCart = React.useCallback(() => setIsOpen(true), []);
  const closeCart = React.useCallback(() => setIsOpen(false), []);
  const toggleCart = React.useCallback(() => setIsOpen((prev) => !prev), []);

  const addItem = React.useCallback((input: NewCartItemInput) => {
    const current = getSnapshot();
    const qtyToAdd = input.quantity ?? 1;
    const hasCustom = Boolean(
      input.customMeasurements &&
        Object.values(input.customMeasurements).some((v) => v.trim() !== "")
    );
    const key = hasCustom
      ? `${input.productId}::${input.size}::${input.colorName}::${Date.now()}`
      : `${input.productId}::${input.size}::${input.colorName}`;

    const existing = !hasCustom
      ? current.find((item) => item.cartItemId === key)
      : undefined;

    if (existing) {
      writeItems(
        current.map((item) =>
          item.cartItemId === key
            ? { ...item, quantity: item.quantity + qtyToAdd }
            : item
        )
      );
    } else {
      const nextItem: CartItem = {
        ...input,
        cartItemId: key,
        quantity: qtyToAdd,
      };
      writeItems([...current, nextItem]);
    }

    setIsOpen(true);
  }, []);

  const updateQuantity = React.useCallback(
    (cartItemId: string, delta: number) => {
      const current = getSnapshot();
      const next = current
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0);
      writeItems(next);
    },
    []
  );

  const removeItem = React.useCallback((cartItemId: string) => {
    const current = getSnapshot();
    writeItems(current.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const clearCart = React.useCallback(() => {
    writeItems(EMPTY_ITEMS);
  }, []);

  const totalItems = React.useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = React.useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const totalSavings = React.useMemo(
    () =>
      items.reduce((sum, item) => {
        if (item.originalPrice && item.originalPrice > item.price) {
          return sum + (item.originalPrice - item.price) * item.quantity;
        }
        return sum;
      }, 0),
    [items]
  );

  const value = React.useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      totalItems,
      subtotal,
      totalSavings,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      isOpen,
      totalItems,
      subtotal,
      totalSavings,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = React.useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
