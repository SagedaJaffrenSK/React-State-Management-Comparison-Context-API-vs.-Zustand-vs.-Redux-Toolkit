import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice.js';
import userReducer from './userSlice.js';
import uiReducer from './uiSlice.js';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    user: userReducer,
    ui: uiReducer,
  },
  // configureStore already wires up redux-thunk + the Redux DevTools Extension
});
