import { configureStore } from '@reduxjs/toolkit';
import { api } from './services/api';
import cart from './slices/cartSlice';
import favorites from './slices/favoritesSlice';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    cart,
    favorites,
  },
  middleware: (getDefault) => getDefault().concat(api.middleware),
});