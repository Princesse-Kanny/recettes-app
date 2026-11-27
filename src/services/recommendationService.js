// Recommandation simple basée sur les favoris :
// 1) on repère la catégorie la plus présente dans les favoris,
// 2) on propose une recette de cette catégorie qui n'est pas déjà en favori.
// (Approche "content-based" élémentaire : point de départ vers une vraie IA.)
export function getRecommendation(recipes, favoriteRecipes) {
  if (!favoriteRecipes || favoriteRecipes.length === 0) return null;

  const counts = {};
  favoriteRecipes.forEach((r) => {
    counts[r.category] = (counts[r.category] || 0) + 1;
  });
  const topCategory = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];

  const favIds = new Set(favoriteRecipes.map((r) => r.id));
  const candidates = recipes.filter((r) => r.category === topCategory && !favIds.has(r.id));
  if (candidates.length === 0) return null;

  // Parmi les candidats, on privilégie les recettes les plus rapides
  const recipe = candidates.sort((a, b) => a.durationMin - b.durationMin)[0];

  return {
    recipe,
    message: `Vous aimez la catégorie « ${topCategory} ». Essayez : ${recipe.title}.`,
  };
}
