// État initial + reducer (logique séparée de l'UI).
export const initialState = {
  recipes: [],
  favorites: [], // liste d'identifiants
  loading: true,
  error: null,
  search: "",
  category: "Toutes",
  difficulty: "Toutes",
  maxDuration: null, // null = pas de limite
  dark: false,
  customTitles: {}, // { [idRecette]: "nom choisi par l'utilisateur" }
  hydrated: false,
};

export function recipeReducer(state, action) {
  switch (action.type) {
    case "HYDRATE":
      return { ...state, ...action.payload, hydrated: true };
    case "LOAD_START":
      return { ...state, loading: true, error: null };
    case "LOAD_SUCCESS":
      return { ...state, loading: false, error: null, recipes: action.payload };
    case "LOAD_FALLBACK":
      return { ...state, loading: false, recipes: action.payload.recipes, error: action.payload.error };
    case "SET_SEARCH":
      return { ...state, search: action.payload };
    case "SET_CATEGORY":
      return { ...state, category: action.payload };
    case "SET_DIFFICULTY":
      return { ...state, difficulty: action.payload };
    case "SET_DURATION":
      return { ...state, maxDuration: action.payload };
    case "RESET_FILTERS":
      return { ...state, search: "", category: "Toutes", difficulty: "Toutes", maxDuration: null };
    case "TOGGLE_FAVORITE": {
      const id = action.payload;
      const favorites = state.favorites.includes(id)
        ? state.favorites.filter((f) => f !== id)
        : [...state.favorites, id];
      return { ...state, favorites };
    }
    case "RENAME_RECIPE": {
      const { id, title } = action.payload;
      const clean = title.trim();
      const customTitles = { ...state.customTitles };
      if (clean) customTitles[id] = clean;
      else delete customTitles[id];
      return { ...state, customTitles };
    }
    case "RESET_TITLE": {
      const customTitles = { ...state.customTitles };
      delete customTitles[action.payload];
      return { ...state, customTitles };
    }
    case "TOGGLE_DARK":
      return { ...state, dark: !state.dark };
    default:
      return state;
  }
}
