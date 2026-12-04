"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { EnquiryItem } from "@/lib/schemas";

const STORAGE_KEY = "altranix_enquiry_items_v1";

interface ToastMessage {
  id: number;
  text: string;
  tone: "success" | "info" | "error";
}

interface EnquiryContextValue {
  items: EnquiryItem[];
  mounted: boolean;
  totalItems: number;
  totalQuantity: number;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (item: Omit<EnquiryItem, "quantity">, quantity?: number) => void;
  updateQuantity: (internalKey: string, quantity: number) => void;
  removeItem: (internalKey: string) => void;
  clearItems: () => void;
  toast: ToastMessage | null;
  dismissToast: () => void;
  showToast: (text: string, tone?: "success" | "info" | "error") => void;
}

const EnquiryContext = createContext<EnquiryContextValue | undefined>(undefined);

function isValidEnquiryItem(value: unknown): value is EnquiryItem {
  if (!value || typeof value !== "object") return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.internalKey === "string" &&
    obj.internalKey.length > 0 &&
    typeof obj.productSlug === "string" &&
    typeof obj.productName === "string" &&
    typeof obj.productLine === "string" &&
    typeof obj.variantCode === "string" &&
    typeof obj.variantLabel === "string" &&
    typeof obj.quantity === "number" &&
    Number.isFinite(obj.quantity) &&
    obj.quantity >= 1
  );
}

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<EnquiryItem[]>([]);
  const [mounted, setMounted] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Hydrate from localStorage strictly after mount to avoid hydration mismatches
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          setItems(parsed.filter(isValidEnquiryItem));
        }
      }
    } catch {
      // Ignore malformed storage state
    } finally {
      setMounted(true);
    }
  }, []);

  // Persist changes after mount
  useEffect(() => {
    if (!mounted) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  }, [items, mounted]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback(
    (text: string, tone: "success" | "info" | "error" = "success") => {
      setToast({ id: Date.now(), text, tone });
    },
    []
  );

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const addItem = useCallback(
    (newItem: Omit<EnquiryItem, "quantity">, quantity = 1) => {
      const safeQty = Math.max(1, Math.min(100000, Math.floor(quantity)));
      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.internalKey === newItem.internalKey
        );
        if (existingIndex >= 0) {
          const updated = [...prev];
          const existing = updated[existingIndex];
          if (existing) {
            updated[existingIndex] = {
              ...existing,
              quantity: Math.min(100000, existing.quantity + safeQty),
            };
          }
          return updated;
        }
        return [...prev, { ...newItem, quantity: safeQty }];
      });
      showToast(
        `Added ${newItem.variantCode || newItem.variantLabel} to your enquiry list.`,
        "success"
      );
    },
    [showToast]
  );

  const updateQuantity = useCallback((internalKey: string, quantity: number) => {
    const safeQty = Math.max(1, Math.min(100000, Math.floor(quantity || 1)));
    setItems((prev) =>
      prev.map((item) =>
        item.internalKey === internalKey ? { ...item, quantity: safeQty } : item
      )
    );
  }, []);

  const removeItem = useCallback(
    (internalKey: string) => {
      setItems((prev) => prev.filter((item) => item.internalKey !== internalKey));
      showToast("Item removed from enquiry list.", "info");
    },
    [showToast]
  );

  const clearItems = useCallback(() => {
    setItems([]);
    showToast("Enquiry list cleared.", "info");
  }, [showToast]);

  const totalItems = items.length;
  const totalQuantity = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const value = useMemo<EnquiryContextValue>(
    () => ({
      items,
      mounted,
      totalItems,
      totalQuantity,
      drawerOpen,
      setDrawerOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearItems,
      toast,
      dismissToast,
      showToast,
    }),
    [
      items,
      mounted,
      totalItems,
      totalQuantity,
      drawerOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearItems,
      toast,
      dismissToast,
      showToast,
    ]
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiry must be used inside EnquiryProvider");
  }
  return ctx;
}
