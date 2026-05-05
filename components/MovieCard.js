import React, { useState, useEffect } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { getMoviePoster } from "../services/movieService";

const MovieCard = ({ item, onPress, height = 110 }) => {
  const [poster, setPoster] = useState(null);

  useEffect(() => {
    (async () => {
      const url = await getMoviePoster(item.id);
      if (url) setPoster(url);
    })();
  }, [item.id]);

  return (
    <TouchableOpacity style={s.card} onPress={onPress}>
      {poster ? (
        <Image
          source={{ uri: poster }}
          style={[s.img, { height }]}
          resizeMode="cover"
        />
      ) : (
        <View
          style={[
            s.fallback,
            { height, backgroundColor: item.bg || "#1a1030" },
          ]}
        >
          <Text style={{ fontSize: 30 }}>{item.emoji}</Text>
        </View>
      )}
      <View style={s.body}>
        <Text style={s.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={s.meta}>{item.genre || item.meta}</Text>
        <Text style={s.rating}>★ {item.rating}</Text>
      </View>
    </TouchableOpacity>
  );
};

const s = StyleSheet.create({
  card: {
    width: "48%",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#161628",
    borderWidth: 0.5,
    borderColor: "#222238",
  },
  img: { width: "100%" },
  fallback: { width: "100%", alignItems: "center", justifyContent: "center" },
  body: { padding: 8 },
  title: { color: "#fff", fontSize: 12, fontWeight: "500", marginBottom: 2 },
  meta: { color: "#555", fontSize: 10, marginBottom: 2 },
  rating: { color: "#c8a800", fontSize: 10 },
});

export default MovieCard;
