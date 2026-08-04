import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  transactions: [],
  pendingTransaction: null,
  loading: false,
  error: null,
};

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    fetchTransactionsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchTransactionsSuccess: (state, action) => {
      state.loading = false;
      state.transactions = action.payload;
    },
    fetchTransactionsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    startTransaction: (state, action) => {
      state.pendingTransaction = {
        ...action.payload,
        status: 'initiated',
        timestamp: new Date().toISOString(),
      };
    },
    updateTransactionStatus: (state, action) => {
      if (state.pendingTransaction) {
        state.pendingTransaction.status = action.payload.status;
        state.pendingTransaction.step = action.payload.step;
      }
    },
    completeTransaction: (state, action) => {
      if (state.pendingTransaction) {
        state.transactions.unshift({
          ...state.pendingTransaction,
          ...action.payload,
          status: 'completed',
          completedAt: new Date().toISOString(),
        });
        state.pendingTransaction = null;
      }
    },
    cancelTransaction: (state) => {
      state.pendingTransaction = null;
    },
  },
});

export const {
  fetchTransactionsStart,
  fetchTransactionsSuccess,
  fetchTransactionsFailure,
  startTransaction,
  updateTransactionStatus,
  completeTransaction,
  cancelTransaction,
} = transactionsSlice.actions;

export default transactionsSlice.reducer;
