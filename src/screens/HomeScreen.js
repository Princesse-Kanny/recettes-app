import React, { useCallback, useMemo } from "react";
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useRecipes } from "../context/RecipeContext";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import RecipeCard from "../components/RecipeCard";
import RecommendationCard from "../components/RecommendationCard";
import { getRecommendation } from "../services/recommendationService";

const DIFFICULTIES = ["Toutes", "Facile", "Moyen", "Difficile"].map((d) => ({ label: d, value: d }));
const DURATIONS = [
  { label: "Toute durée", value: null },
  { label: "≤ 15 min", value: 15 },
  { label: "≤ 30 min", value: 30 },
  { label: "≤ 45 min", value: 45 },
];

export default function HomeScreen({ navigation }) {
  const {
    colors, loading, error, reload,
    search, setSearch,
    category, setCategory, categories,
    difficulty, setDifficulty,
    maxDuration, setMaxDuration,
    filteredRecipes, favorites, toggleFavorite, resetFilters,
    recipes, favoriteRecipes,
  } = useRecipes();

  const recommendation = useMemo(
    () => getRecommendation(recipes, favoriteRecipes),
    [recipes, favoriteRecipes]
  );

  const categoryOptions = useMemo(() => categories.map((c) => ({ label: c, value: c })), [categories]);

  const openDetails = useCallback((recipe) => navigation.navigate("Details", { id: recipe.id }), [navigation]);

  const renderItem = useCallback(
    ({ item }) => (
      <RecipeCard
        recipe={item}
        isFavorite={favorites.includes(item.id)}
        onPress={openDetails}
        onToggleFavorite={toggleFavorite}
      />
    ),
    [favorites, openDetails, toggleFavorite]
  );

  const header = (
    <View>
      <Header title="Recettes" subtitle={`${filteredRecipes.length} recette(s)`} />
      {recommendation ? (
        <RecommendationCard recommendation={recommendation} onPress={openDetails} />
      ) : null}
      <SearchBar value={search} onChangeText={setSearch} />
      <CategoryFilter options={categoryOptions} selected={category} onSelect={setCategory} />
      <CategoryFilter options={DIFFICULTIES} selected={difficulty} onSelect={setDifficulty} />
      <CategoryFilter options={DURATIONS} selected={maxDuration} onSelect={setMaxDuration} />
      {error ? (
        <TouchableOpacity onPress={reload} style={[styles.banner, { backgroundColor: colors.accent }]}>
          <Text style={{ color: "#3A2A00", fontWeight: "600" }}>{error} Touchez pour réessayer.</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={["top"]}>
      {loading && filteredRecipes.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={{ color: colors.muted, marginTop: 12 }}>Chargement des recettes…</Text>
        </View>
      ) : (
        <FlatList
          data={filteredRecipes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListHeaderComponent={header}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={{ color: colors.text, fontSize: 16, fontWeight: "600" }}>Aucune recette trouvée</Text>
              <TouchableOpacity onPress={resetFilters} style={[styles.resetBtn, { backgroundColor: colors.primary }]}>
                <Text style={{ color: colors.onPrimary, fontWeight: "700" }}>Réinitialiser les filtres</Text>
              </TouchableOpacity>
            </View>
          }
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          refreshing={loading}
          onRefresh={reload}
          // Optimisation de la liste
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={7}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 16, paddingBottom: 30 },
  center: { alignItems: "center", justifyContent: "center", padding: 40 },
  banner: { padding: 12, borderRadius: 12, marginBottom: 14 },
  resetBtn: { marginTop: 14, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12 },
});
