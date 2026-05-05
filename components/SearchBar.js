import React from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";
import theme from "../styles/themes";

const SearchBar = ({ value, onChangeText, onClear }) => (
  <View style={styles.container}>
    {/* Ícono de lupa */}
    <Text style={styles.icon}>⌕</Text>
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      placeholder="Buscar película... (mín. 3 letras)"
      placeholderTextColor={theme.colors.textDim}
      returnKeyType="search"
    />
    {/* Botón limpiar — solo aparece si hay texto */}
    {value.length > 0 && (
      <TouchableOpacity onPress={onClear} style={styles.clear}>
        <Text style={styles.clearText}>✕</Text>
      </TouchableOpacity>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radius.md,
    borderWidth: 0.5,
    borderColor: theme.colors.borderLight,
    marginHorizontal: theme.spacing.md,
    paddingHorizontal: 14,
    gap: 10,
  },
  icon: {
    color: theme.colors.accent,
    fontSize: 20,
  },
  input: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 14,
    paddingVertical: 12,
  },
  clear: { padding: 4 },
  clearText: { color: theme.colors.textDim, fontSize: 13 },
});

export default SearchBar;
