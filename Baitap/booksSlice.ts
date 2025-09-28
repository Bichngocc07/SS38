import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  category: string;
}

interface BookState {
  items: Book[];
  loading: boolean;
}

const initialState: BookState = {
  items: [],
  loading: false,
};

export const fetchBooks = createAsyncThunk("books/fetchBooks", async () => {
  const res = await axios.get<Book[]>("http://localhost:3001/books");
  return res.data;
});

const bookSlice = createSlice({
  name: "books",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBooks.rejected, (state) => {
        state.loading = false;
      });
  },
});

export default bookSlice.reducer;
