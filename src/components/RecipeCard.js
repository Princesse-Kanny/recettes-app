import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Image } from "expo-image"; // cache disque automatique
import { useRecipes } from "../context/RecipeContext";
import FavoriteButton from "./FavoriteButton";
import RenameButton from "./RenameButton";

function RecipeCard({ recipe, isFavorite, onPress, onToggleFavorite }) {
  const { colors } = useRecipes();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress(recipe)}
      style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}
    >
      {recipe.image ? (
        <Image
          source={{ uri: recipe.image }}
          style={styles.image}
          contentFit="cover"
          cachePolicy="disk"
          transition={200}
        />
      ) : (
        <View style={[styles.image, styles.placeholder, { backgroundColor: colors.chip }]}>
          <Text style={{ fontSize: 48 }}>🍽️</Text>
        </View>
      )}

      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {recipe.title}
        </Text>
        <Text style={{ color: colors.muted, marginTop: 4 }}>
          {recipe.category} · {recipe.difficulty} · {recipe.durationMin} min
        </Text>
        <View style={styles.footer}>
          <FavoriteButton active={isFavorite} onPress={() => onToggleFavorite(recipe.id)} />
          <RenameButton recipe={recipe} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

// memo : la carte ne se re-rend que si ses props changent
export default React.memo(RecipeCard);

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    marginBottom: 18,
    overflow: "hidden",
    borderWidth: 1,
  },
  image: { width: "100%", height: 190 },
  placeholder: { alignItems: "center", justifyContent: "center" },
  content: { padding: 14 },
  title: { fontSize: 21, fontWeight: "800" },
  footer: { flexDirection: "row", marginTop: 12 },
});
