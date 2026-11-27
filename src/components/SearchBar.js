import React from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useRecipes } from "../context/RecipeContext";

export default function SearchBar({ value, onChangeText }) {
  const { colors } = useRecipes();
  return (
    <View style={[styles.box, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={{ fontSize: 16, marginRight: 8 }}>🔍</Text>
      <TextInput
        style={[styles.input, { color: colors.text }]}
        placeholder="Nom ou ingrédient (ex : citron)"
        placeholderTextColor={colors.muted}
        value={value}
        onChangeText={onChangeText}
        autoCorrect={false}
        returnKeyType="search"
      />
      {value.length > 0 && (
        <TouchableOpacity onPress={() => onChangeText("")} accessibilityLabel="Effacer la recherche">
          <Text style={{ color: colors.muted, fontSize: 18, paddingHorizontal: 6 }}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
  },
  input: { flex: 1, paddingVertical: 13, fontSize: 16 },
});
