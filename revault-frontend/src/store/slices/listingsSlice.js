import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  listings: [],
  selectedListing: null,
  loading: false,
  error: null,
  filters: {
    category: 'all',
    priceRange: [0, 1000],
    sortBy: 'newest',
  },
};

const listingsSlice = createSlice({
  name: 'listings',
  initialState,
  reducers: {
    fetchListingsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchListingsSuccess: (state, action) => {
      state.loading = false;
      state.listings = action.payload;
    },
    fetchListingsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setSelectedListing: (state, action) => {
      state.selectedListing = action.payload;
    },
    addListing: (state, action) => {
      state.listings.unshift(action.payload);
    },
    updateFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearSelectedListing: (state) => {
      state.selectedListing = null;
    },
  },
});

export const {
  fetchListingsStart,
  fetchListingsSuccess,
  fetchListingsFailure,
  setSelectedListing,
  addListing,
  updateFilters,
  clearSelectedListing,
} = listingsSlice.actions;

export default listingsSlice.reducer;
