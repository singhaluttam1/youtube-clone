import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {},
  reducers: {
    cacheResult: (state, action) => {
      // ✅ Safely update cache
      const key = Object.keys(action.payload)[0];
      state[key] = action.payload[key];
    },
  },
});

export const { cacheResult } = searchSlice.actions;
export default searchSlice.reducer;