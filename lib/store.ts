import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CartItem = {
  id: number
  name: string
  price: number
  image?: string
  quantity: number
  size?: string
  color?: string
}

export type WishlistItem = {
  id: number
  name: string
  price: number
  image?: string
}

type CartStore = {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  addItem: (item: Omit<CartItem, 'quantity'>) => void
  removeItem: (id: number) => void
  increase: (id: number) => void
  decrease: (id: number) => void
  clearCart: () => void
  replaceItems: (items: CartItem[]) => void
}

type WishlistStore = {
  items: WishlistItem[]
  totalWishlistItems: number
  toggleItem: (item: WishlistItem) => void
  removeItem: (id: number) => void
  isInWishlist: (id: number) => boolean
  clearWishlist: () => void
  replaceItems: (items: WishlistItem[]) => void
}

const cartTotals = (items: CartItem[]) => ({
  items,
  totalItems: items.reduce((sum, i) => sum + i.quantity, 0),
  totalPrice: items.reduce((sum, i) => sum + i.price * i.quantity, 0),
})

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [], totalItems: 0, totalPrice: 0,
      addItem: (item) => set((state) => {
        const existing = state.items.find((i) => i.id === item.id)
        const updated = existing
          ? state.items.map((i) => i.id === item.id ? { ...i, ...item, quantity: i.quantity + 1 } : i)
          : [...state.items, { ...item, quantity: 1 }]
        return cartTotals(updated)
      }),
      removeItem: (id) => set((state) => cartTotals(state.items.filter((i) => i.id !== id))),
      increase: (id) => set((state) => cartTotals(state.items.map((i) => i.id === id ? { ...i, quantity: i.quantity + 1 } : i))),
      decrease: (id) => set((state) => cartTotals(state.items.map((i) => i.id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i))),
      clearCart: () => set({ items: [], totalItems: 0, totalPrice: 0 }),
      replaceItems: (items) => set(cartTotals(items)),
    }),
    { name: 'nostra-cart' }
  )
)

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [], totalWishlistItems: 0,
      toggleItem: (item) => set((state) => {
        const exists = state.items.some((i) => i.id === item.id)
        const items = exists ? state.items.filter((i) => i.id !== item.id) : [...state.items, item]
        return { items, totalWishlistItems: items.length }
      }),
      removeItem: (id) => set((state) => {
        const items = state.items.filter((i) => i.id !== id)
        return { items, totalWishlistItems: items.length }
      }),
      isInWishlist: (id) => get().items.some((i) => i.id === id),
      clearWishlist: () => set({ items: [], totalWishlistItems: 0 }),
      replaceItems: (items) => set({ items, totalWishlistItems: items.length }),
    }),
    { name: 'nostra-wishlist' }
  )
)
