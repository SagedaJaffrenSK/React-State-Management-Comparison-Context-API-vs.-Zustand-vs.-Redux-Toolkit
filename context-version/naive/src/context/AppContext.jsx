import { createContext, useContext, useReducer } from 'react';

// NAIVE VERSION: a single context holds cart + user + ui state together.
// Any component reading ANY value from this context re-renders on EVERY
// dispatch, regardless of which slice changed. This is intentional --
// it's the performance problem this version is meant to demonstrate.

const initialState = {
  cart: { items: [], isOpen: false },
  user: { name: 'Alex Doe', isLoggedIn: true },
  ui: { theme: 'dark', notification: null },
};

function reducer(state, action) {
  switch (action.type) {
    case 'cart/add': {
      const existing = state.cart.items.find(i => i.productId === action.payload.id);
      const items = existing
        ? state.cart.items.map(i =>
            i.productId === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [...state.cart.items, { productId: action.payload.id, name: action.payload.name, quantity: 1, price: action.payload.price }];
      return { ...state, cart: { ...state.cart, items } };
    }
    case 'cart/remove':
      return { ...state, cart: { ...state.cart, items: state.cart.items.filter(i => i.productId !== action.payload) } };
    case 'cart/updateQty':
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items
            .map(i => i.productId === action.payload.id ? { ...i, quantity: Math.max(0, action.payload.qty) } : i)
            .filter(i => i.quantity > 0),
        },
      };
    case 'cart/toggle':
      return { ...state, cart: { ...state.cart, isOpen: !state.cart.isOpen } };
    case 'ui/setTheme':
      return { ...state, ui: { ...state.ui, theme: action.payload } };
    default:
      return state;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
