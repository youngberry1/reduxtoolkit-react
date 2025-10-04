// src/features/counter/counterSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Async action simulating API fetch
export const fetchInitialCount = createAsyncThunk(
  'counter/fetchInitialCount',
  async () => {
    // simulate network request
    const response = await new Promise((resolve) =>
      setTimeout(() => resolve({ initialCount: 42 }), 1000)
    );
    return response.initialCount;
  }
);

export const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0,
    loading: false,
    error: null,
  },
  reducers: {
    increment: (state) => { state.value += 1; },
    decrement: (state) => { state.value -= 1; },
    reset: (state) => { state.value = 0; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInitialCount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInitialCount.fulfilled, (state, action) => {
        state.value = action.payload;
        state.loading = false;
      })
      .addCase(fetchInitialCount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;
