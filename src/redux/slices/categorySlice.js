import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  categories: [],
};
const categorySlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    setCategories: (state, action) => {
      state.categories = action.payload;
    },
  },
});

export const { setCategories } = categorySlice.actions;
export const selectCategories = (state) => state.categories.categories;
export default categorySlice.reducer;
