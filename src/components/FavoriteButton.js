import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useRecipes } from "../context/RecipeContext";

export default function FavoriteButton({ active, onPress, large = false }) {
  const { colors } = useRecipes();
  return (
    <TouchableOpacity
      onPress={onPress}
      accessibilityLabel={active ? "Retirer des favoris" : "Ajouter aux favoris"}
      style={[
        large ? styles.large : styles.small,
        { backgroundColor: active ? colors.favorite : colors.chip },
      ]}
    >
      <Text style={{ fontSize: large ? 16 : 14, fontWeight: "700", color: active ? "#FFF" : colors.text }}>
        {active ? "❤️ Retirer" : "🤍 Favori"}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  small: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10 },
  large: { paddingVertical: 14, borderRadius: 12, alignItems: "center", marginTop: 8 },
});
