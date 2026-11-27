// VERSION REDUX TOOLKIT du même état (alternative à useReducer + Context).
// Non branchée par défaut. Pour l'utiliser :
//   npm install @reduxjs/toolkit react-redux
//   <Provider store={store}> autour de l'app, puis useSelector / useDispatch.
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { initialState } from "../recipeStore";

const recipeSlice = createSlice({
  name: "recipes",
  initialState,
  reducers: {
    setRecipes(state, action) {
      state.recipes = action.payload;
      state.loading = false;
    },
    setSearch(state, action) {
      state.search = action.payload;
    },
    setCategory(state, action) {
      state.category = action.payload;
    },
    toggleFavorite(state, action) {
      // Redux Toolkit autorise l'écriture "mutable" (Immer s'occupe de l'immuabilité)
      const i = state.favorites.indexOf(action.payload);
      if (i >= 0) state.favorites.splice(i, 1);
      else state.favorites.push(action.payload);
    },
  },
});

export const { setRecipes, setSearch, setCategory, toggleFavorite } = recipeSlice.actions;

export const store = configureStore({
  reducer: { recipes: recipeSlice.reducer },
});

/* Exemple d'utilisation dans un composant :
   import { useSelector, useDispatch } from "react-redux";
   const favorites = useSelector((s) => s.recipes.favorites);
   const dispatch = useDispatch();
   dispatch(toggleFavorite(item.id));
*/
