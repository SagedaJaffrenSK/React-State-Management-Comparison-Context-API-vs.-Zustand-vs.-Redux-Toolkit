import { createContext, useContext, useReducer } from 'react';

const initialState = { theme: 'dark', notification: null };

function reducer(state, action) {
  switch (action.type) {
    case 'setTheme':
      return { ...state, theme: action.payload };
    default:
      return state;
  }
}

const UIContext = createContext(null);

export function UIProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <UIContext.Provider value={{ state, dispatch }}>{children}</UIContext.Provider>;
}

export function useUIContext() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUIContext must be used within UIProvider');
  return ctx;
}
