import React, { createContext, useContext, useState, useEffect } from "react";
import { PRODUCTS, Product } from "@/src/data/mockData";

export interface EnquiryItem {
  product: Product;
  quantity: number;
}

interface StoredEnquiryEntry {
  id: string;
  quantity: number;
}

interface EnquiryContextType {
  items: EnquiryItem[];
  isOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearItems: () => void;
  totalCount: number;
}

const STORAGE_KEY = "tgr_enquiry_shortlist";
const MAX_QUANTITY = 99;
const EnquiryContext = createContext<EnquiryContextType | undefined>(undefined);

function clampQuantity(qty: unknown): number {
  if (typeof qty !== "number" || !Number.isFinite(qty)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(qty)));
}

function loadStoredShortlist(): EnquiryItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
    const validated: EnquiryItem[] = [];
    const seen = new Set<string>();

    for (const entry of parsed) {
      if (!entry || typeof entry !== "object") continue;
      const record = entry as Record<string, unknown>;
      // Support both compact { id, quantity } and legacy { product: { id }, quantity } shapes
      const candidateId =
        typeof record.id === "string"
          ? record.id
          : record.product && typeof record.product === "object"
          ? (record.product as Record<string, unknown>).id
          : null;

      if (typeof candidateId !== "string" || seen.has(candidateId)) continue;
      const canonicalProduct = byId.get(candidateId);
      if (!canonicalProduct) continue;

      seen.add(candidateId);
      validated.push({
        product: canonicalProduct,
        quantity: clampQuantity(record.quantity),
      });
    }

    return validated;
  } catch {
    return [];
  }
}

export const EnquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<EnquiryItem[]>(loadStoredShortlist);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      if (items.length === 0) {
        localStorage.removeItem(STORAGE_KEY);
        return;
      }
      const compact: StoredEnquiryEntry[] = items.map((item) => ({
        id: item.product.id,
        quantity: clampQuantity(item.quantity),
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  const openDrawer = () => setIsOpen(true);
  const closeDrawer = () => setIsOpen(false);

  const addItem = (product: Product, quantity = 1) => {
    const safeDelta = clampQuantity(quantity);
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: clampQuantity(item.quantity + safeDelta) }
            : item
        );
      }
      return [...prev, { product, quantity: safeDelta }];
    });
    setIsOpen(true);
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: clampQuantity(quantity) }
          : item
      )
    );
  };

  const clearItems = () => setItems([]);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <EnquiryContext.Provider
      value={{
        items,
        isOpen,
        openDrawer,
        closeDrawer,
        addItem,
        removeItem,
        updateQuantity,
        clearItems,
        totalCount,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = () => {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }
  return context;
};
