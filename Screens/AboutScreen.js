import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from "react-native";

const AboutScreen = () => {
  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0d0d1a" />

      <View style={s.header}>
        <Text style={s.headerTitle}>Documentación</Text>
        <Text style={s.headerSub}>MovieFinder App — Estructura y código</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 16, paddingBottom: 40 }}
      >
        {/* Hero */}
        <View style={s.hero}>
          <Text style={s.heroIcon}>🎬</Text>
          <Text style={s.heroTitle}>MovieFinder App</Text>
          <Text style={s.heroDesc}>
            App móvil desarrollada en React Native con Expo que consume la API
            de OMDb para buscar películas en tiempo real.
          </Text>
        </View>

        {/* Estructura */}
        <SectionLabel>Estructura del proyecto</SectionLabel>
        <FileCard
          icon="📱"
          name="App.js"
          desc="Punto de entrada. Configura la navegación entre pantallas con Stack Navigator."
        />
        <FileCard
          icon="🏠"
          name="screens/HomeScreen.js"
          desc="Pantalla principal con buscador, cartelera, tendencias y menú de navegación."
        />
        <FileCard
          icon="🎥"
          name="screens/DetailScreen.js"
          desc="Muestra el detalle completo: poster real, sinopsis, director y actores desde la API."
        />
        <FileCard
          icon="🔌"
          name="services/movieService.js"
          desc="Centraliza todas las llamadas a la API. Exporta searchMovies, getMovieDetail y getMoviePoster."
        />
        <FileCard
          icon="🧩"
          name="components/"
          desc="MovieItem, MovieCard, MovieList, SearchBar — componentes reutilizables de UI."
        />
        <FileCard
          icon="🎨"
          name="styles/theme.js"
          desc="Colores, espaciados y bordes globales. Cambiar aquí afecta toda la app."
        />

        {/* Conceptos técnicos */}
        <SectionLabel>Conceptos técnicos</SectionLabel>
        <ConceptCard
          title="useState"
          tag="Hook"
          desc="Maneja el estado local: texto del buscador, lista de películas, estado de carga y errores. Cada cambio re-renderiza el componente."
        />
        <ConceptCard
          title="useEffect"
          tag="Hook"
          desc="Detecta cambios en el texto buscado e implementa el debounce: espera 500ms antes de llamar a la API para evitar peticiones innecesarias."
        />
        <ConceptCard
          title="fetch + async/await"
          tag="API"
          desc="Consume la API REST de OMDb. Usa try/catch para manejar errores de red y siempre devuelve un objeto con { success, data, error }."
        />
        <ConceptCard
          title="Stack Navigator"
          tag="Navegación"
          desc="Gestiona la navegación entre Home y Detail. Pasa datos entre pantallas mediante route.params."
        />
        <ConceptCard
          title="FlatList"
          tag="Rendimiento"
          desc="Renderiza listas largas de forma eficiente. Solo monta los elementos visibles en pantalla, ahorrando memoria."
        />
        <ConceptCard
          title="Debounce"
          tag="Optimización"
          desc="Técnica que retrasa la ejecución de una función hasta que el usuario deja de escribir. Evita una petición a la API por cada letra."
        />

        {/* Flujo */}
        <SectionLabel>Flujo de la app</SectionLabel>
        <View style={s.flowCard}>
          <FlowStep
            num={1}
            text="Usuario escribe en el buscador (mínimo 3 caracteres)"
          />
          <FlowArrow />
          <FlowStep
            num={2}
            text="Debounce espera 500ms sin actividad del usuario"
          />
          <FlowArrow />
          <FlowStep
            num={3}
            text="movieService llama a la API de OMDb con fetch"
          />
          <FlowArrow />
          <FlowStep
            num={4}
            text="HomeScreen actualiza el estado y muestra resultados o error"
          />
          <FlowArrow />
          <FlowStep
            num={5}
            text="Usuario toca una película → navega a DetailScreen"
          />
          <FlowArrow />
          <FlowStep
            num={6}
            text="DetailScreen carga poster real y detalles completos"
            last
          />
        </View>

        {/* Criterios */}
        <SectionLabel>Criterios de evaluación</SectionLabel>
        <View style={s.grid}>
          <CriteriaBox pct="20%" label="useState / useEffect" />
          <CriteriaBox pct="20%" label="Consumo de API" />
          <CriteriaBox pct="15%" label="Renderizado" />
          <CriteriaBox pct="15%" label="Estados de carga" />
          <CriteriaBox pct="15%" label="Corrección errores" />
          <CriteriaBox pct="10%" label="Organización" />
        </View>

        {/* Problemas resueltos */}
        <SectionLabel>Problemas resueltos</SectionLabel>
        <View style={s.fixCard}>
          {[
            "Validación mínimo 3 caracteres antes de buscar",
            "Debounce implementado para evitar peticiones innecesarias",
            "Indicador de carga (ActivityIndicator) mientras espera la API",
            'Mensaje "No se encontraron películas" cuando no hay resultados',
            "Manejo de errores de red con try/catch en todos los fetch",
            "Código modular separado en archivos con responsabilidad única",
            "Poster real cargado desde la API (no hardcodeado)",
            "IDs de IMDb reales para cada película de la cartelera",
          ].map((fix, i) => (
            <View key={i} style={[s.fixRow, i < 7 && s.fixBorder]}>
              <Text style={s.fixCheck}>✓</Text>
              <Text style={s.fixText}>{fix}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// ─── Componentes auxiliares ────────────────────────────────────

const SectionLabel = ({ children }) => (
  <Text style={s.sectionLabel}>{children}</Text>
);

const FileCard = ({ icon, name, desc }) => (
  <View style={s.fileCard}>
    <Text style={s.fileIcon}>{icon}</Text>
    <View style={{ flex: 1 }}>
      <Text style={s.fileName}>{name}</Text>
      <Text style={s.fileDesc}>{desc}</Text>
    </View>
  </View>
);

const ConceptCard = ({ title, tag, desc }) => (
  <View style={s.conceptCard}>
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginBottom: 6,
      }}
    >
      <Text style={s.conceptTitle}>{title}</Text>
      <View style={s.conceptTag}>
        <Text style={s.conceptTagText}>{tag}</Text>
      </View>
    </View>
    <Text style={s.conceptDesc}>{desc}</Text>
  </View>
);

const FlowStep = ({ num, text, last }) => (
  <View style={[s.flowStep, last && { marginBottom: 0 }]}>
    <View style={s.flowNum}>
      <Text style={s.flowNumText}>{num}</Text>
    </View>
    <Text style={s.flowText}>{text}</Text>
  </View>
);

const FlowArrow = () => <Text style={s.flowArrow}>↓</Text>;

const CriteriaBox = ({ pct, label }) => (
  <View style={s.criteriaBox}>
    <Text style={s.criteriaPct}>{pct}</Text>
    <Text style={s.criteriaLabel}>{label}</Text>
  </View>
);

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d0d1a" },
  header: {
    padding: 16,
    paddingTop: 20,
    borderBottomWidth: 0.5,
    borderBottomColor: "#1a1a2e",
  },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "600" },
  headerSub: { color: "#555", fontSize: 11, marginTop: 2 },
  hero: {
    backgroundColor: "#161628",
    borderRadius: 16,
    borderWidth: 0.5,
    borderColor: "#222238",
    padding: 18,
    marginBottom: 20,
    alignItems: "center",
  },
  heroIcon: { fontSize: 40, marginBottom: 10 },
  heroTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 6,
  },
  heroDesc: {
    color: "#666",
    fontSize: 12,
    lineHeight: 18,
    textAlign: "center",
  },
  sectionLabel: {
    color: "#e94560",
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.8,
    textTransform: "uppercase",
    marginBottom: 10,
    marginTop: 6,
  },
  fileCard: {
    backgroundColor: "#161628",
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: "#222238",
    padding: 12,
    marginBottom: 6,
    flexDirection: "row",
    gap: 10,
  },
  fileIcon: { fontSize: 18, marginTop: 1 },
  fileName: {
    color: "#b060e0",
    fontSize: 12,
    fontWeight: "500",
    marginBottom: 3,
    fontFamily: "monospace",
  },
  fileDesc: { color: "#666", fontSize: 11, lineHeight: 16 },
  conceptCard: {
    backgroundColor: "#161628",
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: "#222238",
    padding: 12,
    marginBottom: 6,
  },
  conceptTitle: { color: "#fff", fontSize: 13, fontWeight: "500" },
  conceptTag: {
    backgroundColor: "#1a0a10",
    borderWidth: 0.5,
    borderColor: "#3a1020",
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  conceptTagText: { color: "#e94560", fontSize: 10 },
  conceptDesc: { color: "#666", fontSize: 11, lineHeight: 17 },
  flowCard: {
    backgroundColor: "#161628",
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: "#222238",
    padding: 14,
    marginBottom: 6,
  },
  flowStep: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  flowNum: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#e94560",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  flowNumText: { color: "#fff", fontSize: 10, fontWeight: "600" },
  flowText: { color: "#ccc", fontSize: 12, flex: 1, lineHeight: 16 },
  flowArrow: { color: "#333", fontSize: 14, marginLeft: 32, marginBottom: 4 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 6 },
  criteriaBox: {
    width: "47%",
    backgroundColor: "#161628",
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: "#222238",
    padding: 12,
    alignItems: "center",
  },
  criteriaPct: {
    color: "#e94560",
    fontSize: 20,
    fontWeight: "500",
    marginBottom: 4,
  },
  criteriaLabel: { color: "#555", fontSize: 10, textAlign: "center" },
  fixCard: {
    backgroundColor: "#161628",
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: "#222238",
    padding: 14,
  },
  fixRow: { flexDirection: "row", gap: 10, paddingVertical: 8 },
  fixBorder: { borderBottomWidth: 0.5, borderBottomColor: "#222238" },
  fixCheck: { color: "#30c090", fontSize: 13, fontWeight: "600", marginTop: 1 },
  fixText: { color: "#ccc", fontSize: 12, flex: 1, lineHeight: 17 },
});

export default AboutScreen;
