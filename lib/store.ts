import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CartItem = {
  id: number
  name: string
  price: number
  image?: string
  quantity: number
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
}

type WishlistStore = {
  items: WishlistItem[]
  totalWishlistItems: number
  toggleItem: (item: WishlistItem) => void
  removeItem: (id: number) => void
  isInWishlist: (id: number) => boolean
  clearWishlist: () => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,

      addItem: (item) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === item.id)

          let updatedItems: CartItem[]

          if (existing) {
            updatedItems = state.items.map((i) =>
              i.id === item.id
                ? { ...i, quantity: i.quantity + 1 }
                : i
            )
          } else {
            updatedItems = [...state.items, { ...item, quantity: 1 }]
          }

          return {
            items: updatedItems,
            totalItems: updatedItems.reduce((sum, i) => sum + i.quantity, 0),
            totalPrice: updatedItems.reduce(
              (sum, i) => sum + i.price * i.quantity,
              0
            ),
          }
        }),

      removeItem: (id) =>
        set((state) => {
          const updatedItems = state.items.filter((i) => i.id !== id)

          return {
            items: updatedItems,
            totalItems: updatedItems.reduce((sum, i) => sum + i.quantity, 0),
            totalPrice: updatedItems.reduce(
              (sum, i) => sum + i.price * i.quantity,
              0
            ),
          }
        }),

      increase: (id) =>
        set((state) => {
          const updatedItems = state.items.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          )

          return {
            items: updatedItems,
            totalItems: updatedItems.reduce((sum, i) => sum + i.quantity, 0),
            totalPrice: updatedItems.reduce(
              (sum, i) => sum + i.price * i.quantity,
              0
            ),
          }
        }),

      decrease: (id) =>
        set((state) => {
          const updatedItems = state.items
            .map((i) =>
              i.id === id
                ? { ...i, quantity: Math.max(1, i.quantity - 1) }
                : i
            )
            .filter((i) => i.quantity > 0)

          return {
            items: updatedItems,
            totalItems: updatedItems.reduce((sum, i) => sum + i.quantity, 0),
            totalPrice: updatedItems.reduce(
              (sum, i) => sum + i.price * i.quantity,
              0
            ),
          }
        }),

      clearCart: () =>
        set({
          items: [],
          totalItems: 0,
          totalPrice: 0,
        }),
    }),
    { name: 'nostra-cart' }
  )
)

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      totalWishlistItems: 0,

      toggleItem: (item) =>
        set((state) => {
          const exists = state.items.some((i) => i.id === item.id)

          const updatedItems = exists
            ? state.items.filter((i) => i.id !== item.id)
            : [...state.items, item]

          return {
            items: updatedItems,
            totalWishlistItems: updatedItems.length,
          }
        }),

      removeItem: (id) =>
        set((state) => {
          const updatedItems = state.items.filter((i) => i.id !== id)

          return {
            items: updatedItems,
            totalWishlistItems: updatedItems.length,
          }
        }),

      isInWishlist: (id) => get().items.some((i) => i.id === id),

      clearWishlist: () =>
        set({
          items: [],
          totalWishlistItems: 0,
        }),
    }),
    { name: 'nostra-wishlist' }
  )
)