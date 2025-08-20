import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchCats = createAsyncThunk("cats/fetchCats", async () => {
  const res = await axios.get("https://api.thecatapi.com/v1/images/search?limit=10");
  return res.data; 
});

const catSlice = createSlice({
  name: "cats",
  initialState: {
    images: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCats.fulfilled, (state, action) => {
        state.images = action.payload;
        state.loading = false;
      })
      .addCase(fetchCats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default catSlice.reducer;
