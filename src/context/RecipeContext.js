import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { initialState, recipeReducer } from "../store/recipeStore";
import { fetchRecipes } from "../services/apiService";
import { LOCAL_RECIPES } from "../data/recipes";
import { lightColors, darkColors } from "../theme";

const STORAGE_KEY = "recettes:v1";
const RecipeContext = createContext(null);

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""); // ignore les accents

export function RecipeProvider({ children }) {
  const [state, dispatch] = useReducer(recipeReducer, initialState);

  // 1) Lecture de la persistance locale (favoris + thème)
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const saved = JSON.parse(raw);
          dispatch({
            type: "HYDRATE",
            payload: {
              favorites: saved.favorites || [],
              dark: !!saved.dark,
              customTitles: saved.customTitles || {},
            },
          });
          return;
        }
      } catch (e) {
        console.warn("Lecture AsyncStorage impossible", e);
      }
      dispatch({ type: "HYDRATE", payload: {} });
    })();
  }, []);

  // 2) Écriture à chaque changement (après la lecture initiale)
  useEffect(() => {
    if (!state.hydrated) return;
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        favorites: state.favorites,
        dark: state.dark,
        customTitles: state.customTitles,
      })
    ).catch((e) => console.warn("Écriture AsyncStorage impossible", e));
  }, [state.favorites, state.dark, state.customTitles, state.hydrated]);

  // 3) Chargement des recettes : API + données locales, avec repli hors-ligne
  const loadRecipes = useCallback(async () => {
    dispatch({ type: "LOAD_START" });
    try {
      const remote = await fetchRecipes();
      dispatch({ type: "LOAD_SUCCESS", payload: [...LOCAL_RECIPES, ...remote] });
    } catch (e) {
      dispatch({
        type: "LOAD_FALLBACK",
        payload: {
          recipes: LOCAL_RECIPES,
          error: "Connexion impossible : seules les recettes locales sont affichées.",
        },
      });
    }
  }, []);

  useEffect(() => {
    loadRecipes();
  }, [loadRecipes]);

  // 3bis) Recettes avec les noms personnalisés appliqués
  const recipes = useMemo(
    () =>
      state.recipes.map((r) =>
        state.customTitles[r.id]
          ? { ...r, title: state.customTitles[r.id], originalTitle: r.title, renamed: true }
          : r
      ),
    [state.recipes, state.customTitles]
  );

  // 4) Liste filtrée (recherche nom/ingrédient + catégorie + difficulté + durée)
  const filteredRecipes = useMemo(() => {
    const q = normalize(state.search.trim());
    return recipes.filter((r) => {
      if (q) {
        const inTitle = normalize(r.title).includes(q);
        const inIngredients = r.ingredients.some((i) => normalize(i).includes(q));
        if (!inTitle && !inIngredients) return false;
      }
      if (state.category !== "Toutes" && r.category !== state.category) return false;
      if (state.difficulty !== "Toutes" && r.difficulty !== state.difficulty) return false;
      if (state.maxDuration && r.durationMin > state.maxDuration) return false;
      return true;
    });
  }, [recipes, state.search, state.category, state.difficulty, state.maxDuration]);

  const categories = useMemo(
    () => ["Toutes", ...Array.from(new Set(recipes.map((r) => r.category))).sort()],
    [recipes]
  );

  const favoriteRecipes = useMemo(
    () => recipes.filter((r) => state.favorites.includes(r.id)),
    [recipes, state.favorites]
  );

  const value = useMemo(
    () => ({
      ...state,
      recipes,
      colors: state.dark ? darkColors : lightColors,
      filteredRecipes,
      favoriteRecipes,
      categories,
      reload: loadRecipes,
      setSearch: (v) => dispatch({ type: "SET_SEARCH", payload: v }),
      setCategory: (v) => dispatch({ type: "SET_CATEGORY", payload: v }),
      setDifficulty: (v) => dispatch({ type: "SET_DIFFICULTY", payload: v }),
      setMaxDuration: (v) => dispatch({ type: "SET_DURATION", payload: v }),
      resetFilters: () => dispatch({ type: "RESET_FILTERS" }),
      toggleFavorite: (id) => dispatch({ type: "TOGGLE_FAVORITE", payload: id }),
      toggleDark: () => dispatch({ type: "TOGGLE_DARK" }),
      renameRecipe: (id, title) => dispatch({ type: "RENAME_RECIPE", payload: { id, title } }),
      resetTitle: (id) => dispatch({ type: "RESET_TITLE", payload: id }),
    }),
    [state, recipes, filteredRecipes, favoriteRecipes, categories, loadRecipes]
  );

  return <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>;
}

export function useRecipes() {
  const ctx = useContext(RecipeContext);
  if (!ctx) throw new Error("useRecipes doit être utilisé dans <RecipeProvider>");
  return ctx;
}
