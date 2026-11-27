import React, { useCallback } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useRecipes } from "../context/RecipeContext";
import Header from "../components/Header";
import RecipeCard from "../components/RecipeCard";

export default function FavoritesScreen({ navigation }) {
  const { colors, favoriteRecipes, favorites, toggleFavorite } = useRecipes();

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

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={["top"]}>
      <FlatList
        data={favoriteRecipes}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={<Header title="Favoris" subtitle={`${favoriteRecipes.length} recette(s)`} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={{ color: colors.text, fontSize: 16, fontWeight: "600" }}>Aucun favori pour l'instant</Text>
            <Text style={{ color: colors.muted, marginTop: 6, textAlign: "center" }}>
              Ajoutez des recettes depuis l'accueil avec le bouton « Favori ».
            </Text>
          </View>
        }
        contentContainerStyle={styles.list}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={7}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 16, paddingBottom: 30 },
  empty: { alignItems: "center", padding: 40 },
});
