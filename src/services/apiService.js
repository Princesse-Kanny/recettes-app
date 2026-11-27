// Service API : TheMealDB (gratuit, sans clé).
// Les données sont converties vers le même format que les recettes locales.
const BASE = "https://www.themealdb.com/api/json/v1/1";
const QUERIES = ["chicken", "beef", "cake", "salad", "fish", "pasta"];

const CATEGORY_FR = {
  Chicken: "Poulet",
  Beef: "Bœuf",
  Dessert: "Dessert",
  Seafood: "Poisson",
  Vegetarian: "Végétarien",
  Vegan: "Végétalien",
  Pasta: "Pâtes",
  Starter: "Entrée",
  Side: "Accompagnement",
  Lamb: "Agneau",
  Pork: "Porc",
  Breakfast: "Petit-déjeuner",
  Goat: "Chèvre",
  Miscellaneous: "Divers",
};

function mapMeal(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`];
    if (name && name.trim()) ingredients.push(name.trim());
  }

  const steps = (meal.strInstructions || "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter((s) => s.length > 3);

  // Estimations (l'API ne fournit ni durée ni difficulté)
  const n = ingredients.length;
  const difficulty = n <= 6 ? "Facile" : n <= 10 ? "Moyen" : "Difficile";
  const durationMin = Math.round((15 + n * 4) / 5) * 5;

  return {
    id: `api-${meal.idMeal}`,
    title: meal.strMeal,
    category: CATEGORY_FR[meal.strCategory] || meal.strCategory || "Divers",
    durationMin,
    difficulty,
    image: meal.strMealThumb || null,
    ingredients,
    steps,
  };
}

export async function fetchRecipes() {
  const responses = await Promise.all(
    QUERIES.map(async (q) => {
      const res = await fetch(`${BASE}/search.php?s=${q}`);
      if (!res.ok) throw new Error(`Erreur réseau (${res.status})`);
      const json = await res.json();
      return json.meals || [];
    })
  );

  // Suppression des doublons
  const unique = new Map();
  responses.flat().forEach((m) => unique.set(m.idMeal, m));
  return Array.from(unique.values()).map(mapMeal);
}
