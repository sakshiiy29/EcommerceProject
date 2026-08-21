import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: null,
  totals: {
    subtotal: 0,
    totalDiscount: 0,
    finalCartAmount: 0,
    totalProducts: 0,
    totalQuantity: 0,
  },
  loading: false,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action) => {
      state.cart = action.payload.cart;
      state.totals = action.payload.totals;
    },
    clearCartState: (state) => {
      state.cart = null;
      state.totals = initialState.totals;
    },
    setCartLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setCart, clearCartState, setCartLoading } = cartSlice.actions;
export default cartSlice.reducer;
