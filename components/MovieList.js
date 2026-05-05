import React from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";
import MovieItem from "./MovieItem.js";
import theme from "../styles/themes.js";

// Componente que renderiza la lista completa de películas
// Recibe: movies (array), onMoviePress (función al seleccionar)
const MovieList = ({ movies, onMoviePress }) => {
  // Si no hay películas, muestra mensaje vacío
  if (movies.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🎥</Text>
        <Text style={styles.emptyText}>No se encontraron películas</Text>
        <Text style={styles.emptySubtext}>
          Intenta con otro término de búsqueda
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={movies}
      // Cada película necesita una key única → usamos imdbID
      keyExtractor={(item) => item.imdbID}
      renderItem={({ item }) => (
        <MovieItem movie={item} onPress={() => onMoviePress(item)} />
      )}
      // Espacio al final de la lista para no tapar el último elemento
      contentContainerStyle={styles.list}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 60,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyText: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "bold",
  },
  emptySubtext: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    marginTop: 8,
  },
});

export default MovieList;
