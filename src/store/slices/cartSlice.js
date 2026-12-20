import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [], // {id,title,price,discont_price,image,count}
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const p = action.payload;
      const found = state.items.find((x) => x.id === p.id);

      if (found) found.count += 1;
      else state.items.push({ ...p, count: 1 });
    },

    changeCount(state, action) {
      const { id, count } = action.payload;
      const item = state.items.find((x) => x.id === id);
      if (!item) return;
      item.count = Math.max(1, count);
    },

    removeFromCart(state, action) {
      state.items = state.items.filter((x) => x.id !== action.payload);
    },

    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, changeCount, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
