import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRecipes } from "../context/RecipeContext";

export default function Header({ title, subtitle }) {
  const { colors, dark, toggleDark } = useRecipes();
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        {subtitle ? <Text style={{ color: colors.muted, marginTop: 2 }}>{subtitle}</Text> : null}
      </View>
      <TouchableOpacity
        onPress={toggleDark}
        accessibilityLabel="Changer de thème"
        style={[styles.themeBtn, { backgroundColor: colors.chip }]}
      >
        <Text style={{ fontSize: 18 }}>{dark ? "☀️" : "🌙"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", marginBottom: 14 },
  title: { fontSize: 30, fontWeight: "800", letterSpacing: -0.5 },
  themeBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
  },
});
