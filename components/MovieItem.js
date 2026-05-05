import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import theme from "../styles/themes";

const MovieItem = ({ movie, onPress }) => {
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.75}
    >
      {/* Poster o emoji placeholder */}
      {hasPoster ? (
        <Image
          source={{ uri: movie.Poster }}
          style={styles.poster}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.posterPlaceholder}>
          <Text style={{ fontSize: 28 }}>🎬</Text>
        </View>
      )}

      <View style={styles.info}>
        {/* Título con ellipsis si es muy largo */}
        <Text style={styles.title} numberOfLines={1}>
          {movie.Title}
        </Text>
        <Text style={styles.meta}>
          {movie.Year} · {movie.Type}
        </Text>

        {/* Pills de género/tipo */}
        <View style={styles.pills}>
          <View style={styles.pillAccent}>
            <Text style={styles.pillAccentText}>{movie.Type}</Text>
          </View>
        </View>
      </View>

      {/* Flecha de navegación */}
      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radius.md,
    borderWidth: 0.5,
    borderColor: theme.colors.border,
    padding: 10,
    gap: 12,
    marginBottom: 2,
  },
  poster: {
    width: 56,
    height: 80,
    borderRadius: theme.radius.sm,
  },
  posterPlaceholder: {
    width: 56,
    height: 80,
    borderRadius: theme.radius.sm,
    backgroundColor: "#1a1030",
    alignItems: "center",
    justifyContent: "center",
  },
  info: { flex: 1, minWidth: 0 },
  title: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 3,
  },
  meta: {
    color: theme.colors.textMuted,
    fontSize: 11,
    marginBottom: 8,
    textTransform: "capitalize",
  },
  pills: { flexDirection: "row", gap: 6 },
  pillAccent: {
    backgroundColor: "#1a0a10",
    borderWidth: 0.5,
    borderColor: "#3a1030",
    borderRadius: theme.radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  pillAccentText: { color: theme.colors.accent, fontSize: 11 },
  arrow: { color: theme.colors.textDim, fontSize: 18, paddingLeft: 4 },
});

export default MovieItem;
