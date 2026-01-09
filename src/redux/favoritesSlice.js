import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favoriterecipes: [], // Updated to handle favorite articles
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const isExisting = state.favoriterecipes.find(
        (recipe) => recipe.idFood === action.payload.idFood
      );
      if (isExisting) {
        state.favoriterecipes = state.favoriterecipes.filter(
          (recipe) => recipe.idFood !== action.payload.idFood
        );
      } else {
        state.favoriterecipes.push(action.payload);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
