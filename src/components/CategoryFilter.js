import React from "react";
import { FlatList, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useRecipes } from "../context/RecipeContext";

// Rangée de puces réutilisable (catégories, difficulté, durée).
// options : [{ label, value }]
export default function CategoryFilter({ options, selected, onSelect }) {
  const { colors } = useRecipes();

  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={options}
      keyExtractor={(o) => o.label}
      style={styles.list}
      keyboardShouldPersistTaps="handled"
      renderItem={({ item }) => {
        const active = item.value === selected;
        return (
          <TouchableOpacity
            onPress={() => onSelect(item.value)}
            style={[
              styles.chip,
              { backgroundColor: active ? colors.primary : colors.chip },
            ]}
          >
            <Text
              style={{
                color: active ? colors.onPrimary : colors.text,
                fontWeight: active ? "700" : "500",
              }}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  list: { flexGrow: 0, marginBottom: 10 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
});
