import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  currentProduct: null,
  filters: {
    category: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
    rating: "",
  },
  sortBy: "newest",
  searchQuery: "",
  pagination: { page: 1, limit: 12, total: 0, totalPages: 1 },
  loading: false,
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
    },
    setCurrentProduct: (state, action) => {
      state.currentProduct = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setPagination: (state, action) => {
      state.pagination = { ...state.pagination, ...action.payload };
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setProducts,
  setCurrentProduct,
  setFilters,
  resetFilters,
  setSortBy,
  setSearchQuery,
  setPagination,
  setLoading,
} = productSlice.actions;
export default productSlice.reducer;
