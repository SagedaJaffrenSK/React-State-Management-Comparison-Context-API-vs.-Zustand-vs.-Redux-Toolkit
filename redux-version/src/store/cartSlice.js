import { createSlice } from '@reduxjs/toolkit';

const initialState = { items: [], isOpen: false };

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItemToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find(i => i.productId === product.id);
      if (existing) {
        existing.quantity += 1; // Immer lets us "mutate" safely
      } else {
        state.items.push({ productId: product.id, name: product.name, quantity: 1, price: product.price });
      }
    },
    removeItemFromCart: (state, action) => {
      state.items = state.items.filter(i => i.productId !== action.payload);
    },
    updateItemQuantity: (state, action) => {
      const { id, qty } = action.payload;
      const item = state.items.find(i => i.productId === id);
      if (item) item.quantity = Math.max(0, qty);
      state.items = state.items.filter(i => i.quantity > 0);
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
  },
});

export const { addItemToCart, removeItemFromCart, updateItemQuantity, toggleCart } = cartSlice.actions;
export default cartSlice.reducer;
