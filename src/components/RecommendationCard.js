import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRecipes } from "../context/RecipeContext";

export default function RecommendationCard({ recommendation, onPress }) {
  const { colors } = useRecipes();
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress(recommendation.recipe)}
      style={[styles.box, { backgroundColor: colors.accent }]}
    >
      <Text style={styles.label}>Pour vous</Text>
      <Text style={styles.text}>{recommendation.message}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  box: { padding: 14, borderRadius: 14, marginBottom: 12 },
  label: { color: "#3A2A00", fontWeight: "800", marginBottom: 4 },
  text: { color: "#3A2A00", fontSize: 15 },
});
