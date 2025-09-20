import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk to fetch ISS location from Open Notify
export const getISSLocation = createAsyncThunk(
  "iss/getISSLocation",
  async () => {
    const res = await fetch("http://api.open-notify.org/iss-now.json");
    const data = await res.json();

    return {
      lat: parseFloat(data.iss_position.latitude),
      lng: parseFloat(data.iss_position.longitude),
      timestamp: new Date(data.timestamp * 1000),
    };
  }
);

const issSlice = createSlice({
  name: "iss",
  initialState: {
    current: null,
    history: [],
  },
  reducers: {
    clearHistory: (state) => {
      state.history = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getISSLocation.fulfilled, (state, action) => {
      state.current = action.payload;

      // Keep a history (limit last 50 positions)
      state.history.unshift(action.payload);
      if (state.history.length > 50) {
        state.history.pop();
      }
    });
  },
});

export const { clearHistory } = issSlice.actions;
export default issSlice.reducer;
