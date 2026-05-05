import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { getMovieDetail } from "../services/movieService";

const DetailScreen = ({ route, navigation }) => {
  const { movie: basic } = route.params;
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      const result = await getMovieDetail(basic.imdbID);
      setLoading(false);
      if (result.success) setDetail(result.movie);
      else setError(result.error);
    })();
  }, []);

  // Usa el poster que vino de la API, no el que pasamos hardcodeado
  const posterUri =
    detail?.Poster && detail.Poster !== "N/A" ? detail.Poster : null;

  return (
    <SafeAreaView style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Poster real de la API */}
        {loading ? (
          <View style={s.posterFallback}>
            <ActivityIndicator color="#e94560" size="large" />
          </View>
        ) : posterUri ? (
          <Image
            source={{ uri: posterUri }}
            style={s.poster}
            resizeMode="cover"
          />
        ) : (
          <View style={s.posterFallback}>
            <Text style={{ fontSize: 72 }}>🎬</Text>
          </View>
        )}

        <View style={s.content}>
          {/* Título y año — usa los del detail si ya cargó */}
          <Text style={s.title}>{detail?.Title || basic.Title}</Text>
          <Text style={s.year}>
            {detail?.Year || basic.Year} · {detail?.Type || basic.Type}
          </Text>

          {/* Error */}
          {error !== "" && !loading && <Text style={s.error}>⚠️ {error}</Text>}

          {/* Detalle completo */}
          {detail && !loading && (
            <>
              <View style={s.statsRow}>
                <StatBox
                  label="IMDb"
                  value={`★ ${detail.imdbRating}`}
                  color="#c8a800"
                />
                <StatBox label="Duración" value={detail.Runtime} color="#fff" />
                <StatBox
                  label="País"
                  value={detail.Country?.split(",")[0]}
                  color="#fff"
                />
              </View>

              <View style={s.genreRow}>
                {detail.Genre?.split(",").map((g) => (
                  <View key={g} style={s.genrePill}>
                    <Text style={s.genreText}>{g.trim()}</Text>
                  </View>
                ))}
              </View>

              <SectionTitle>Sinopsis</SectionTitle>
              <Text style={s.plot}>{detail.Plot}</Text>

              <SectionTitle>Ficha técnica</SectionTitle>
              <View style={s.infoCard}>
                <InfoRow label="Director" value={detail.Director} />
                <InfoRow label="Actores" value={detail.Actors} />
                <InfoRow label="Idioma" value={detail.Language} />
                <InfoRow label="Taquilla" value={detail.BoxOffice} />
              </View>
            </>
          )}

          <TouchableOpacity
            style={s.backBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={s.backText}>← Volver</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const SectionTitle = ({ children }) => (
  <Text
    style={{
      color: "#888",
      fontSize: 11,
      fontWeight: "600",
      letterSpacing: 0.8,
      textTransform: "uppercase",
      marginTop: 20,
      marginBottom: 8,
    }}
  >
    {children}
  </Text>
);

const StatBox = ({ label, value, color }) => (
  <View
    style={{
      flex: 1,
      backgroundColor: "#161628",
      borderRadius: 10,
      borderWidth: 0.5,
      borderColor: "#222238",
      padding: 10,
      alignItems: "center",
    }}
  >
    <Text style={{ color, fontSize: 14, fontWeight: "500" }}>{value}</Text>
    <Text style={{ color: "#555", fontSize: 10, marginTop: 2 }}>{label}</Text>
  </View>
);

const InfoCard = ({ children }) => (
  <View
    style={{
      backgroundColor: "#161628",
      borderRadius: 12,
      borderWidth: 0.5,
      borderColor: "#222238",
      padding: 14,
    }}
  >
    {children}
  </View>
);

const InfoRow = ({ label, value }) => {
  if (!value || value === "N/A") return null;
  return (
    <View
      style={{
        flexDirection: "row",
        paddingVertical: 6,
        borderBottomWidth: 0.5,
        borderBottomColor: "#222238",
      }}
    >
      <Text style={{ color: "#888", fontSize: 13, width: 80 }}>{label}</Text>
      <Text style={{ color: "#fff", fontSize: 13, flex: 1 }}>{value}</Text>
    </View>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d0d1a" },
  poster: { width: "100%", height: 380 },
  posterFallback: {
    height: 280,
    backgroundColor: "#1a1030",
    alignItems: "center",
    justifyContent: "center",
  },
  content: { padding: 16 },
  title: { color: "#fff", fontSize: 22, fontWeight: "600", marginBottom: 4 },
  year: {
    color: "#888",
    fontSize: 13,
    marginBottom: 16,
    textTransform: "capitalize",
  },
  statsRow: { flexDirection: "row", gap: 10, marginBottom: 14 },
  genreRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 6 },
  genrePill: {
    backgroundColor: "#1a0a10",
    borderWidth: 0.5,
    borderColor: "#3a1030",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  genreText: { color: "#e94560", fontSize: 12 },
  plot: { color: "#aaa", fontSize: 14, lineHeight: 22 },
  error: { color: "#ff6b6b", fontSize: 13, marginVertical: 16 },
  infoCard: {
    backgroundColor: "#161628",
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: "#222238",
    padding: 14,
  },
  backBtn: {
    marginTop: 28,
    marginBottom: 16,
    backgroundColor: "#161628",
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: "#2a2a40",
    padding: 14,
    alignItems: "center",
  },
  backText: { color: "#e94560", fontSize: 14, fontWeight: "500" },
});

export default DetailScreen;
