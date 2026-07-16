import { create } from 'zustand';

// A single Zustand store holding the whole app state. There is no
// Provider needed. Components subscribe via selectors (see components/*),
// so a component only re-renders when the specific slice it selected
// actually changes value.

export const useAppStore = create((set, get) => ({
  cart: { items: [], isOpen: false },
  user: { name: 'Alex Doe', isLoggedIn: true },
  ui: { theme: 'dark', notification: null },

  addToCart: (product) => set((state) => {
    const existing = state.cart.items.find(i => i.productId === product.id);
    const items = existing
      ? state.cart.items.map(i => i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      : [...state.cart.items, { productId: product.id, name: product.name, quantity: 1, price: product.price }];
    return { cart: { ...state.cart, items } };
  }),

  removeFromCart: (productId) => set((state) => ({
    cart: { ...state.cart, items: state.cart.items.filter(i => i.productId !== productId) },
  })),

  updateQuantity: (productId, qty) => set((state) => ({
    cart: {
      ...state.cart,
      items: state.cart.items
        .map(i => i.productId === productId ? { ...i, quantity: Math.max(0, qty) } : i)
        .filter(i => i.quantity > 0),
    },
  })),

  toggleCart: () => set((state) => ({ cart: { ...state.cart, isOpen: !state.cart.isOpen } })),

  setTheme: (theme) => set((state) => ({ ui: { ...state.ui, theme } })),
}));
