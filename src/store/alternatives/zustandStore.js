// VERSION ZUSTAND du même état (alternative légère, moins de code).
// Non branchée par défaut. Pour l'utiliser : npm install zustand
import { create } from "zustand";

export const useRecipeStore = create((set) => ({
  favorites: [],
  search: "",
  category: "Toutes",

  setSearch: (value) => set({ search: value }),
  setCategory: (value) => set({ category: value }),
  toggleFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.includes(id)
        ? state.favorites.filter((f) => f !== id)
        : [...state.favorites, id],
    })),
}));

/* Exemple d'utilisation dans un composant (pas de Provider nécessaire) :
   const favorites = useRecipeStore((s) => s.favorites);
   const toggleFavorite = useRecipeStore((s) => s.toggleFavorite);
*/
