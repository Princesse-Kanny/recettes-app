import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Modal,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { useRecipes } from "../context/RecipeContext";

// Bouton "Renommer" + fenêtre de saisie.
// Le nouveau nom est sauvegardé (AsyncStorage) et remplace le nom d'origine partout.
export default function RenameButton({ recipe, large = false }) {
  const { colors, renameRecipe, resetTitle } = useRecipes();
  const [visible, setVisible] = useState(false);
  const [text, setText] = useState(recipe.title);

  const open = () => {
    setText(recipe.title);
    setVisible(true);
  };
  const close = () => setVisible(false);

  const save = () => {
    // Un nom vide rétablit le nom d'origine
    renameRecipe(recipe.id, text);
    close();
  };

  const reset = () => {
    resetTitle(recipe.id);
    close();
  };

  return (
    <>
      <TouchableOpacity
        onPress={open}
        accessibilityLabel="Renommer la recette"
        style={[large ? styles.large : styles.small, { backgroundColor: colors.chip }]}
      >
        <Text style={{ color: colors.text, fontWeight: "700", fontSize: large ? 16 : 14 }}>
          ✏️ Renommer
        </Text>
      </TouchableOpacity>

      <Modal visible={visible} transparent animationType="fade" onRequestClose={close}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.overlay}
        >
          <View style={[styles.box, { backgroundColor: colors.surface }]}>
            <Text style={[styles.heading, { color: colors.text }]}>Renommer la recette</Text>

            <TextInput
              value={text}
              onChangeText={setText}
              autoFocus
              selectTextOnFocus
              maxLength={60}
              placeholder="Nom de la recette"
              placeholderTextColor={colors.muted}
              style={[styles.input, { color: colors.text, borderColor: colors.border }]}
              onSubmitEditing={save}
              returnKeyType="done"
            />

            {recipe.renamed ? (
              <TouchableOpacity onPress={reset} style={{ marginTop: 10 }}>
                <Text style={{ color: colors.primary, fontWeight: "600" }}>
                  Rétablir le nom d'origine : {recipe.originalTitle}
                </Text>
              </TouchableOpacity>
            ) : null}

            <View style={styles.actions}>
              <TouchableOpacity onPress={close} style={[styles.btn, { backgroundColor: colors.chip }]}>
                <Text style={{ color: colors.text, fontWeight: "700" }}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={save} style={[styles.btn, { backgroundColor: colors.primary }]}>
                <Text style={{ color: colors.onPrimary, fontWeight: "700" }}>Enregistrer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  small: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10, marginLeft: 8 },
  large: { paddingVertical: 14, borderRadius: 12, alignItems: "center", marginTop: 8 },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 24,
  },
  box: { borderRadius: 18, padding: 20 },
  heading: { fontSize: 20, fontWeight: "800", marginBottom: 14 },
  input: { borderWidth: 1, borderRadius: 12, padding: 12, fontSize: 17 },
  actions: { flexDirection: "row", justifyContent: "flex-end", marginTop: 18 },
  btn: { paddingVertical: 11, paddingHorizontal: 18, borderRadius: 10, marginLeft: 10 },
});
