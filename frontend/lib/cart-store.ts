'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Test, UpsellBundle } from './types'

export interface CartItem {
  test: Test
}

interface CartStore {
  items: CartItem[]
  upsellToast: UpsellBundle | null
  isCartOpen: boolean

  addItem: (test: Test) => void
  removeItem: (testId: string) => void
  hasItem: (testId: string) => boolean
  clearCart: () => void
  setUpsellToast: (bundle: UpsellBundle | null) => void
  setCartOpen: (open: boolean) => void
  totalPrice: () => number
  totalCount: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      upsellToast: null,
      isCartOpen: false,

      addItem: (test) => {
        const exists = get().items.some((i) => i.test.id === test.id)
        if (!exists) {
          set((s) => ({ items: [...s.items, { test }] }))
        }
      },

      removeItem: (testId) =>
        set((s) => ({ items: s.items.filter((i) => i.test.id !== testId) })),

      hasItem: (testId) => get().items.some((i) => i.test.id === testId),

      clearCart: () => set({ items: [] }),

      setUpsellToast: (bundle) => set({ upsellToast: bundle }),

      setCartOpen: (open) => set({ isCartOpen: open }),

      totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.test.price, 0),

      totalCount: () => get().items.length,
    }),
    {
      name: 'even-cart',
      // Only persist items, not UI state
      partialize: (state) => ({ items: state.items }),
    }
  )
)