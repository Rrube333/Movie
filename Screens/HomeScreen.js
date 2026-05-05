import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";
import MovieItem from "../components/MovieItem";
import { searchMovies, getMoviePoster } from "../services/movieService";
import themes from "../styles/themes";
import MovieCard from "../components/MovieCard";

const TABS = ["Inicio", "Tendencias", "Cartelera", "Mi lista"];

const GENRES = [
  { label: "Acción", color: "#e94560", bg: "#1a0a10", border: "#3a1020" },
  { label: "Terror", color: "#b060e0", bg: "#1a1030", border: "#2a1050" },
  { label: "Sci-Fi", color: "#4090e0", bg: "#0a1020", border: "#102040" },
  { label: "Drama", color: "#c8a800", bg: "#1a1400", border: "#302400" },
  { label: "Comedia", color: "#30c090", bg: "#051510", border: "#0a2820" },
];

const BILLBOARD = [
  {
    id: "tt1877830",
    emoji: "🦇",
    title: "The Batman",
    year: "2022",
    rating: "7.8",
    bg: "#1a0d20",
  },
  {
    id: "tt0816692",
    emoji: "🚀",
    title: "Interstellar",
    year: "2014",
    rating: "8.6",
    bg: "#0a1020",
  },
  {
    id: "tt15398776",
    emoji: "☢️",
    title: "Oppenheimer",
    year: "2023",
    rating: "8.3",
    bg: "#100a0a",
  },
  {
    id: "tt1630029",
    emoji: "🌿",
    title: "Avatar 2",
    year: "2022",
    rating: "7.6",
    bg: "#0a1a10",
  },
];

const TRENDING = [
  {
    id: "tt15239678",
    emoji: "🏜️",
    title: "Dune: Part Two",
    meta: "2024 · Sci-Fi",
    rating: "8.5",
    badge: "HOT",
    bg: "#1a0808",
  },
  {
    id: "tt11271038",
    emoji: "🌱",
    title: "Poor Things",
    meta: "2023 · Drama",
    rating: "7.9",
    badge: "NEW",
    bg: "#0a100a",
  },
  {
    id: "tt10872600",
    emoji: "🕷️",
    title: "Spider-Man NWH",
    meta: "2021 · Acción",
    rating: "8.3",
    badge: "HOT",
    bg: "#100a18",
  },
];

const CARTELERA = [
  {
    id: "tt1877830",
    emoji: "🦇",
    title: "The Batman",
    year: "2022",
    genre: "Acción",
    rating: "7.8",
    bg: "#1a0d20",
  },
  {
    id: "tt15398776",
    emoji: "☢️",
    title: "Oppenheimer",
    year: "2023",
    genre: "Drama",
    rating: "8.3",
    bg: "#100a0a",
  },
  {
    id: "tt15239678",
    emoji: "🏜️",
    title: "Dune: Part Two",
    year: "2024",
    genre: "Sci-Fi",
    rating: "8.5",
    bg: "#1a0808",
  },
  {
    id: "tt1630029",
    emoji: "🌿",
    title: "Avatar 2",
    year: "2022",
    genre: "Acción",
    rating: "7.6",
    bg: "#0a1a10",
  },
  {
    id: "tt10872600",
    emoji: "🕷️",
    title: "Spider-Man NWH",
    year: "2021",
    genre: "Acción",
    rating: "8.3",
    bg: "#100a18",
  },
  {
    id: "tt11271038",
    emoji: "🌱",
    title: "Poor Things",
    year: "2023",
    genre: "Drama",
    rating: "7.9",
    bg: "#0a100a",
  },
];

const MY_LIST = [
  {
    id: "tt0468569",
    emoji: "🃏",
    title: "The Dark Knight",
    year: "2008",
    rating: "9.0",
    bg: "#100800",
  },
  {
    id: "tt0816692",
    emoji: "🚀",
    title: "Interstellar",
    year: "2014",
    rating: "8.6",
    bg: "#0a1020",
  },
  {
    id: "tt0137523",
    emoji: "🧼",
    title: "Fight Club",
    year: "1999",
    rating: "8.8",
    bg: "#0a0a10",
  },
];

// Mini poster para filas (tendencias, mi lista)
const PosterThumb = ({ item }) => {
  const [poster, setPoster] = useState(null);

  useEffect(() => {
    (async () => {
      const url = await getMoviePoster(item.id);
      if (url) setPoster(url);
    })();
  }, [item.id]);

  return poster ? (
    <Image
      source={{ uri: poster }}
      style={{ width: 40, height: 54, borderRadius: 8 }}
      resizeMode="cover"
    />
  ) : (
    <View
      style={{
        width: 40,
        height: 54,
        borderRadius: 8,
        backgroundColor: item.bg || "#1a1030",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={{ fontSize: 18 }}>{item.emoji}</Text>
    </View>
  );
};

const HomeScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState("Inicio");
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [activeGenre, setActiveGenre] = useState("");
  const [myList, setMyList] = useState(MY_LIST);

  useEffect(() => {
    if (query.trim().length < 3) {
      setMovies([]);
      setError("");
      setHasSearched(false);
      return;
    }
    const timer = setTimeout(() => fetchMovies(query.trim()), 500);
    return () => clearTimeout(timer);
  }, [query]);

  const fetchMovies = async (text) => {
    setLoading(true);
    setError("");
    setHasSearched(true);
    const result = await searchMovies(text);
    setLoading(false);
    if (result.success) setMovies(result.movies);
    else {
      setError(result.error);
      setMovies([]);
    }
  };

  const handleClear = () => {
    setQuery("");
    setMovies([]);
    setError("");
    setHasSearched(false);
  };

  const goToDetail = (item) => {
    navigation.navigate("Detail", {
      movie: {
        imdbID: item.id,
        Title: item.title,
        Year: item.year,
        Poster: "N/A",
        Type: "movie",
      },
    });
  };

  const removeFromList = (id) => {
    setMyList((prev) => prev.filter((m) => m.id !== id));
  };

  // ─── Cartelera horizontal ──────────────────────────────────
  const renderBillboard = () => (
    <View style={s.section}>
      <View style={s.secHdr}>
        <Text style={s.secTitle}>🔥 En cartelera ahora</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}
      >
        {BILLBOARD.map((m) => (
          <MovieCard
            key={m.id}
            item={m}
            height={80}
            onPress={() => goToDetail(m)}
          />
        ))}
      </ScrollView>
    </View>
  );

  // ─── Billboard destacado ───────────────────────────────────
  const renderFeatured = () => (
    <View style={[s.section, { paddingHorizontal: 16 }]}>
      <View style={s.secHdr}>
        <Text style={s.secTitle}>🎬 Destacado de la semana</Text>
      </View>
      <View style={s.bbCard}>
        <View style={s.bbImgRow}>
          <Text style={{ fontSize: 26 }}>🃏</Text>
          <Text style={{ fontSize: 26 }}>🦇</Text>
          <Text style={{ fontSize: 26 }}>🌆</Text>
        </View>
        <View style={s.bbBody}>
          <View style={s.bbTag}>
            <Text style={s.bbTagText}>ESTRENO</Text>
          </View>
          <Text style={s.bbTitle}>The Dark Knight</Text>
          <Text style={s.bbDesc}>
            En Gotham City, el Joker siembra el caos mientras Batman enfrenta su
            mayor prueba moral.
          </Text>
          <View style={s.bbRow}>
            <Text style={s.bbInfo}>2h 32m · Acción · ★ 9.0</Text>
            <TouchableOpacity
              style={s.bbBtn}
              onPress={() =>
                goToDetail({
                  id: "tt0468569",
                  title: "The Dark Knight",
                  year: "2008",
                })
              }
            >
              <Text style={s.bbBtnText}>Ver detalle</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  // ─── Tendencias home ───────────────────────────────────────
  const renderTrending = () => (
    <View style={[s.section, { paddingHorizontal: 16 }]}>
      <View style={s.secHdr}>
        <Text style={s.secTitle}>📈 Tendencias</Text>
      </View>
      {TRENDING.map((m, i) => (
        <TouchableOpacity
          key={m.id}
          style={s.trCard}
          onPress={() => goToDetail(m)}
        >
          <Text style={s.trNum}>{i + 1}</Text>
          <PosterThumb item={m} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={s.trTitle} numberOfLines={1}>
              {m.title}
            </Text>
            <Text style={s.trMeta}>
              {m.meta} · ★ {m.rating}
            </Text>
          </View>
          <View style={[s.badge, m.badge === "HOT" ? s.badgeHot : s.badgeNew]}>
            <Text
              style={[
                s.badgeText,
                { color: m.badge === "HOT" ? "#e94560" : "#88cc20" },
              ]}
            >
              {m.badge}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  // ─── Tab: Inicio ───────────────────────────────────────────
  const renderHome = () => (
    <ScrollView showsVerticalScrollIndicator={false}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingVertical: 10,
          gap: 8,
        }}
      >
        {GENRES.map((g) => (
          <TouchableOpacity
            key={g.label}
            style={[
              s.genreChip,
              { backgroundColor: g.bg, borderColor: g.border },
              activeGenre === g.label && { borderColor: g.color },
            ]}
            onPress={() =>
              setActiveGenre(activeGenre === g.label ? "" : g.label)
            }
          >
            <Text style={[s.genreText, { color: g.color }]}>{g.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      {renderBillboard()}
      {renderFeatured()}
      {renderTrending()}
      <View style={{ height: 20 }} />
    </ScrollView>
  );

  // ─── Tab: Tendencias ───────────────────────────────────────
  const renderTendencias = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 16, gap: 10 }}
    >
      <Text style={s.tabPageTitle}>📈 Lo más visto esta semana</Text>
      {[...TRENDING, ...BILLBOARD].map((m, i) => (
        <TouchableOpacity
          key={m.id + i}
          style={s.trCard}
          onPress={() => goToDetail(m)}
        >
          <Text style={s.trNum}>{i + 1}</Text>
          <PosterThumb item={m} />
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={s.trTitle} numberOfLines={1}>
              {m.title}
            </Text>
            <Text style={s.trMeta}>
              {m.year || m.meta} · ★ {m.rating}
            </Text>
          </View>
          <Text style={{ color: "#555", fontSize: 16 }}>›</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );

  // ─── Tab: Cartelera ────────────────────────────────────────
  const renderCartelera = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 16 }}
    >
      <Text style={s.tabPageTitle}>🎬 En cines ahora</Text>
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 10,
          marginTop: 8,
        }}
      >
        {CARTELERA.map((m) => (
          <MovieCard
            key={m.id}
            item={m}
            height={110}
            onPress={() => goToDetail(m)}
          />
        ))}
      </View>
    </ScrollView>
  );

  // ─── Tab: Mi lista ─────────────────────────────────────────
  const renderMyList = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ padding: 16, gap: 10 }}
    >
      <Text style={s.tabPageTitle}>Películas guardadas</Text>
      {myList.length === 0 ? (
        <View style={s.emptyBox}>
          <Text style={{ fontSize: 44, marginBottom: 12 }}>🎥</Text>
          <Text style={s.emptyText}>Tu lista está vacía</Text>
          <Text style={s.emptyHint}>Agrega películas desde el detalle</Text>
        </View>
      ) : (
        myList.map((m) => (
          <View
            key={m.id}
            style={[s.trCard, { justifyContent: "space-between" }]}
          >
            <TouchableOpacity
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                flex: 1,
              }}
              onPress={() => goToDetail(m)}
            >
              <PosterThumb item={m} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={s.trTitle} numberOfLines={1}>
                  {m.title}
                </Text>
                <Text style={s.trMeta}>
                  {m.year} · ★ {m.rating}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => removeFromList(m.id)}
              style={{ padding: 6 }}
            >
              <Text style={{ color: "#e94560", fontSize: 16 }}>✕</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </ScrollView>
  );

  // ─── Resultados de búsqueda ────────────────────────────────
  const renderSearch = () => (
    <View style={{ flex: 1 }}>
      {loading && (
        <ActivityIndicator color="#e94560" style={{ marginTop: 40 }} />
      )}
      {error !== "" && !loading && (
        <View style={s.errorBox}>
          <Text style={s.errorText}>⚠️ {error}</Text>
        </View>
      )}
      {!loading && (
        <FlatList
          data={movies}
          keyExtractor={(item) => item.imdbID}
          renderItem={({ item }) => (
            <MovieItem
              movie={item}
              onPress={() => navigation.navigate("Detail", { movie: item })}
            />
          )}
          contentContainerStyle={{ padding: 16, gap: 10 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            hasSearched ? (
              <View style={s.emptyBox}>
                <Text style={{ fontSize: 48, marginBottom: 12 }}>🎥</Text>
                <Text style={s.emptyText}>No se encontraron películas</Text>
                <Text style={s.emptyHint}>Intenta con otro término</Text>
              </View>
            ) : null
          }
        />
      )}
    </View>
  );

  const renderTab = () => {
    if (query.length >= 3) return renderSearch();
    switch (activeTab) {
      case "Tendencias":
        return renderTendencias();
      case "Cartelera":
        return renderCartelera();
      case "Mi lista":
        return renderMyList();
      default:
        return renderHome();
    }
  };

  const BOT_NAV = [
    { icon: "⌂", label: "Inicio", tab: "Inicio" },
    { icon: "⌕", label: "Buscar", tab: null },
    { icon: "▶", label: "Cartelera", tab: "Cartelera" },
    { icon: "♡", label: "Mi lista", tab: "Mi lista" },
    { icon: "◎", label: "Perfil", tab: null },
  ];

  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0d0d1a" />

      <View style={s.header}>
        <View>
          <Text style={s.appTitle}>MovieFinder</Text>
          <Text style={s.appSub}>¿Qué vas a ver hoy?</Text>
        </View>
        <TouchableOpacity style={s.notifBtn}>
          <Text style={{ fontSize: 16 }}>🔔</Text>
        </TouchableOpacity>
      </View>

      <View style={s.searchBox}>
        <Text style={s.searchIc}>⌕</Text>
        <TextInput
          style={s.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Buscar película, serie..."
          placeholderTextColor="#444"
          returnKeyType="search"
        />
        {query.length > 0 && (
          <TouchableOpacity onPress={handleClear}>
            <Text style={{ color: "#555", fontSize: 13 }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {query.length > 0 && query.length < 3 && (
        <Text style={s.hint}>Escribe al menos 3 caracteres</Text>
      )}

      {query.length === 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={s.tabBar}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {TABS.map((t) => (
            <TouchableOpacity
              key={t}
              style={s.tab}
              onPress={() => setActiveTab(t)}
            >
              <Text style={[s.tabText, activeTab === t && s.tabActive]}>
                {t}
              </Text>
              {activeTab === t && <View style={s.tabDot} />}
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      <View style={{ flex: 1 }}>{renderTab()}</View>

      <View style={s.botBar}>
        {BOT_NAV.map((item) => {
          const isActive = item.tab === activeTab;
          return (
            <TouchableOpacity
              key={item.label}
              style={s.botItem}
              onPress={() => {
                if (item.label === "Perfil") {
                  navigation.navigate("About");
                } else if (item.tab) {
                  setActiveTab(item.tab);
                }
              }}
            >
              <Text style={[s.botIcon, isActive && { color: "#e94560" }]}>
                {item.icon}
              </Text>
              <Text style={[s.botLabel, isActive && { color: "#e94560" }]}>
                {item.label}
              </Text>
              {isActive && <View style={s.botDot} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
};

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d0d1a" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
  },
  appTitle: { color: "#fff", fontSize: 20, fontWeight: "600" },
  appSub: { color: "#555", fontSize: 11, marginTop: 1 },
  notifBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#161628",
    borderWidth: 0.5,
    borderColor: "#2a2a40",
    alignItems: "center",
    justifyContent: "center",
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#161628",
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: "#2a2a40",
    marginHorizontal: 16,
    paddingHorizontal: 12,
    gap: 8,
    marginBottom: 4,
  },
  searchIc: { color: "#e94560", fontSize: 16 },
  searchInput: { flex: 1, color: "#fff", fontSize: 13, paddingVertical: 10 },
  hint: { color: "#555", fontSize: 11, textAlign: "center", marginBottom: 6 },
  tabBar: {
    borderBottomWidth: 0.5,
    borderBottomColor: "#1a1a2e",
    maxHeight: 36,
  },
  tab: { paddingHorizontal: 14, paddingVertical: 8, alignItems: "center" },
  tabText: { color: "#555", fontSize: 12 },
  tabActive: { color: "#e94560", fontWeight: "500" },
  tabDot: {
    width: 4,
    height: 2,
    borderRadius: 1,
    backgroundColor: "#e94560",
    marginTop: 2,
  },
  tabPageTitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 10,
  },
  section: { marginBottom: 4 },
  secHdr: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  secTitle: { color: "#fff", fontSize: 13, fontWeight: "500" },
  secMore: { color: "#e94560", fontSize: 10 },
  genreChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 0.5,
  },
  genreText: { fontSize: 11 },
  bbCard: {
    backgroundColor: "#161628",
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: "#222238",
    overflow: "hidden",
  },
  bbImgRow: {
    height: 90,
    backgroundColor: "#0f0f20",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  bbBody: { padding: 12 },
  bbTag: {
    alignSelf: "flex-start",
    backgroundColor: "#e94560",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 6,
  },
  bbTagText: { color: "#fff", fontSize: 9, fontWeight: "600" },
  bbTitle: { color: "#fff", fontSize: 14, fontWeight: "500", marginBottom: 4 },
  bbDesc: { color: "#666", fontSize: 11, lineHeight: 16, marginBottom: 10 },
  bbRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bbInfo: { color: "#555", fontSize: 10 },
  bbBtn: {
    backgroundColor: "#e94560",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  bbBtnText: { color: "#fff", fontSize: 11, fontWeight: "500" },
  trCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#161628",
    borderRadius: 12,
    padding: 8,
    borderWidth: 0.5,
    borderColor: "#222238",
    marginBottom: 6,
  },
  trNum: {
    color: "#333",
    fontSize: 15,
    fontWeight: "500",
    width: 18,
    textAlign: "center",
  },
  trTitle: { color: "#fff", fontSize: 12, fontWeight: "500", marginBottom: 2 },
  trMeta: { color: "#555", fontSize: 10 },
  badge: {
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderWidth: 0.5,
  },
  badgeHot: { backgroundColor: "#200a0a", borderColor: "#401010" },
  badgeNew: { backgroundColor: "#1a200a", borderColor: "#304010" },
  badgeText: { fontSize: 9, fontWeight: "600" },
  botBar: {
    flexDirection: "row",
    backgroundColor: "#0d0d1a",
    borderTopWidth: 0.5,
    borderTopColor: "#1a1a2e",
    paddingVertical: 8,
    paddingBottom: 12,
  },
  botItem: { flex: 1, alignItems: "center", gap: 2 },
  botIcon: { fontSize: 18, color: "#444" },
  botLabel: { fontSize: 9, color: "#444" },
  botDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#e94560",
    marginTop: 1,
  },
  errorBox: {
    margin: 16,
    backgroundColor: "#1a0808",
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: "#e94560",
    padding: 14,
  },
  errorText: { color: "#ff6b6b", fontSize: 12 },
  emptyBox: { alignItems: "center", paddingTop: 60 },
  emptyText: { color: "#fff", fontSize: 16, fontWeight: "500" },
  emptyHint: { color: "#555", fontSize: 13, marginTop: 6 },
});

export default HomeScreen;
