import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Image } from "expo-image"; // cache disque automatique

import { useRecipes } from "../context/RecipeContext";
import FavoriteButton from "../components/FavoriteButton";
import RenameButton from "../components/RenameButton";

export default function DetailsScreen({ route }) {
  const { id } = route.params;
  const { colors, recipes, favorites, toggleFavorite } = useRecipes();
  const recipe = recipes.find((r) => r.id === id);

  if (!recipe) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Recette introuvable.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={{ paddingBottom: 40 }}>
      {recipe.image ? (
        <Image
          source={{ uri: recipe.image }}
          style={styles.image}
          contentFit="cover"
          cachePolicy="disk"
          transition={200}
        />
      ) : (
        <View style={[styles.image, styles.center, { backgroundColor: colors.chip }]}>
          <Text style={{ fontSize: 64 }}>🍽️</Text>
        </View>
      )}

      <View style={styles.body}>
        <Text style={[styles.title, { color: colors.text }]}>{recipe.title}</Text>
        <Text style={{ color: colors.muted, marginTop: 4 }}>
          {recipe.category} · {recipe.difficulty} · {recipe.durationMin} min
        </Text>

        <FavoriteButton
          large
          active={favorites.includes(recipe.id)}
          onPress={() => toggleFavorite(recipe.id)}
        />

        <RenameButton recipe={recipe} large />

        <Text style={[styles.section, { color: colors.text }]}>Ingrédients</Text>
        {recipe.ingredients.map((ing, i) => (
          <Text key={`${ing}-${i}`} style={[styles.line, { color: colors.text }]}>
            • {ing}
          </Text>
        ))}

        <Text style={[styles.section, { color: colors.text }]}>Préparation</Text>
        {recipe.steps.map((step, i) => (
          <View key={i} style={styles.stepRow}>
            <Text style={[styles.stepNum, { color: colors.primary }]}>{i + 1}.</Text>
            <Text style={[styles.stepText, { color: colors.text }]}>{step}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center" },
  image: { width: "100%", height: 260 },
  body: { padding: 18 },
  title: { fontSize: 28, fontWeight: "800", letterSpacing: -0.5 },
  section: { fontSize: 20, fontWeight: "800", marginTop: 24, marginBottom: 8 },
  line: { fontSize: 16, lineHeight: 26 },
  stepRow: { flexDirection: "row", marginBottom: 10 },
  stepNum: { fontWeight: "800", width: 26, fontSize: 16 },
  stepText: { flex: 1, fontSize: 16, lineHeight: 24 },
});
