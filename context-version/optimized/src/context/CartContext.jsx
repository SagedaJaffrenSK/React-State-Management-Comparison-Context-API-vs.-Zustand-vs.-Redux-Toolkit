import { createContext, useContext, useReducer } from 'react';

// OPTIMIZED: cart state lives in its OWN context/provider. Components that
// only need user or ui data never subscribe to this one, so they don't
// re-render when the cart changes.

const initialState = { items: [], isOpen: false };

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.items.find(i => i.productId === action.payload.id);
      const items = existing
        ? state.items.map(i => i.productId === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...state.items, { productId: action.payload.id, name: action.payload.name, quantity: 1, price: action.payload.price }];
      return { ...state, items };
    }
    case 'remove':
      return { ...state, items: state.items.filter(i => i.productId !== action.payload) };
    case 'updateQty':
      return {
        ...state,
        items: state.items
          .map(i => i.productId === action.payload.id ? { ...i, quantity: Math.max(0, action.payload.qty) } : i)
          .filter(i => i.quantity > 0),
      };
    case 'toggle':
      return { ...state, isOpen: !state.isOpen };
    default:
      return state;
  }
}

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <CartContext.Provider value={{ state, dispatch }}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCartContext must be used within CartProvider');
  return ctx;
}
