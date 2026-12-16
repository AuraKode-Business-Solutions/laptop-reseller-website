'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type {
  BrandName,
  ChassisVisualType,
  Product,
  ProductCategory,
  ScreenSizeGroup,
} from '@/data/technoCatalog';

export interface CartItem {
  configKey: string;
  productId: string;
  slug: string;
  sku: string;
  name: string;
  shortName: string;
  visualType?: ChassisVisualType;
  imageUrl?: string;
  ramLabel: string;
  ssdLabel: string;
  warrantyTier: '6-month' | '1-year' | 'accessory';
  warrantyLabel: string;
  unitPrice: number;
  mrp: number;
  quantity: number;
  isAccessory?: boolean;
}

export interface CatalogFilters {
  category: ProductCategory | 'All Stock';
  brands: BrandName[];
  processors: Array<'i5' | 'i7' | 'Ryzen' | 'Apple M'>;
  rams: Array<8 | 16 | 32>;
  ssds: Array<256 | 512 | 1024>;
  screenSizes: ScreenSizeGroup[];
  maxPrice: number;
  onlyReadyDispatch: boolean;
  useCase: string;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'savings-desc';
  viewMode: 'grid' | 'table';
}

export interface WhatsAppPreviewContext {
  product: Product;
  configSummary: string;
  finalPrice: number;
}

interface TechnoStoreState {
  cart: CartItem[];
  compareIds: string[];
  wishlistIds: string[];
  commandSearchOpen: boolean;
  cartOpen: boolean;
  filterSheetOpen: boolean;
  whatsAppPreview: WhatsAppPreviewContext | null;
  compareToast: string | null;
  filters: CatalogFilters;

  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (configKey: string) => void;
  updateCartQty: (configKey: string, delta: number) => void;
  clearCart: () => void;

  toggleCompare: (productId: string) => void;
  removeCompare: (productId: string) => void;
  clearCompare: () => void;
  clearCompareToast: () => void;

  toggleWishlist: (productId: string) => void;

  setCommandSearchOpen: (open: boolean) => void;
  setCartOpen: (open: boolean) => void;
  setFilterSheetOpen: (open: boolean) => void;
  openWhatsAppPreview: (ctx: WhatsAppPreviewContext) => void;
  closeWhatsAppPreview: () => void;

  updateFilters: (partial: Partial<CatalogFilters>) => void;
  toggleArrayFilter: <K extends 'brands' | 'processors' | 'rams' | 'ssds' | 'screenSizes'>(
    key: K,
    value: CatalogFilters[K][number]
  ) => void;
  resetFilters: () => void;
}

export const DEFAULT_FILTERS: CatalogFilters = {
  category: 'All Stock',
  brands: [],
  processors: [],
  rams: [],
  ssds: [],
  screenSizes: [],
  maxPrice: 120000,
  onlyReadyDispatch: false,
  useCase: '',
  sortBy: 'featured',
  viewMode: 'grid',
};

export const useTechnoStore = create<TechnoStoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      compareIds: ['tc-x1c-g10', 'tc-lat-7430'],
      wishlistIds: [],
      commandSearchOpen: false,
      cartOpen: false,
      filterSheetOpen: false,
      whatsAppPreview: null,
      compareToast: null,
      filters: DEFAULT_FILTERS,

      addToCart: (item) =>
        set((state) => {
          const existing = state.cart.find((c) => c.configKey === item.configKey);
          if (existing) {
            return {
              cart: state.cart.map((c) =>
                c.configKey === item.configKey ? { ...c, quantity: c.quantity + 1 } : c
              ),
              cartOpen: true,
            };
          }
          return {
            cart: [...state.cart, { ...item, quantity: 1 }],
            cartOpen: true,
          };
        }),

      removeFromCart: (configKey) =>
        set((state) => ({
          cart: state.cart.filter((c) => c.configKey !== configKey),
        })),

      updateCartQty: (configKey, delta) =>
        set((state) => ({
          cart: state.cart
            .map((c) =>
              c.configKey === configKey ? { ...c, quantity: c.quantity + delta } : c
            )
            .filter((c) => c.quantity > 0),
        })),

      clearCart: () => set({ cart: [] }),

      toggleCompare: (productId) => {
        const current = get().compareIds;
        if (current.includes(productId)) {
          set({
            compareIds: current.filter((id) => id !== productId),
            compareToast: null,
          });
          return;
        }
        if (current.length >= 3) {
          set({
            compareToast: 'Compare tray holds up to 3 laptops. Remove one to add another.',
          });
          return;
        }
        set({
          compareIds: [...current, productId],
          compareToast: null,
        });
      },

      removeCompare: (productId) =>
        set((state) => ({
          compareIds: state.compareIds.filter((id) => id !== productId),
          compareToast: null,
        })),

      clearCompare: () => set({ compareIds: [], compareToast: null }),
      clearCompareToast: () => set({ compareToast: null }),

      toggleWishlist: (productId) =>
        set((state) => ({
          wishlistIds: state.wishlistIds.includes(productId)
            ? state.wishlistIds.filter((id) => id !== productId)
            : [...state.wishlistIds, productId],
        })),

      setCommandSearchOpen: (open) => set({ commandSearchOpen: open }),
      setCartOpen: (open) => set({ cartOpen: open }),
      setFilterSheetOpen: (open) => set({ filterSheetOpen: open }),
      openWhatsAppPreview: (ctx) => set({ whatsAppPreview: ctx }),
      closeWhatsAppPreview: () => set({ whatsAppPreview: null }),

      updateFilters: (partial) =>
        set((state) => ({
          filters: { ...state.filters, ...partial },
        })),

      toggleArrayFilter: (key, value) =>
        set((state) => {
          const arr = state.filters[key] as Array<typeof value>;
          const exists = arr.includes(value);
          const next = exists ? arr.filter((v) => v !== value) : [...arr, value];
          return {
            filters: {
              ...state.filters,
              [key]: next,
            },
          };
        }),

      resetFilters: () => set({ filters: DEFAULT_FILTERS }),
    }),
    {
      name: 'techno-computech-laptops-v3',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        compareIds: state.compareIds,
        wishlistIds: state.wishlistIds,
      }),
    }
  )
);
