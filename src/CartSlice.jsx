import { createSlice } from '@reduxjs/toolkit';
export const CartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem(state, { payload }) {
      const existing = state.items.find(item => item.id === payload.id);
      if (existing) existing.quantity += 1;
      else state.items.push({ ...payload, quantity: 1 });
    },
    removeItem(state, { payload: id }) {
      state.items = state.items.filter(item => item.id !== id);
    },
    updateQuantity(state, { payload: { id, quantity } }) {
      if (!Number.isInteger(quantity)) return;
      if (quantity <= 0) state.items = state.items.filter(item => item.id !== id);
      else {
        const item = state.items.find(item => item.id === id);
        if (item) item.quantity = quantity;
      }
    }
  }
});
export const { addItem, removeItem, updateQuantity } = CartSlice.actions;
export const selectCartCount = state => state.cart.items.reduce((sum,item) => sum + item.quantity, 0);
export const selectCartTotal = state => state.cart.items.reduce((sum,item) => sum + item.price * item.quantity, 0);
export default CartSlice.reducer;
