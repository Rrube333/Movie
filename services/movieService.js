// Servicio que maneja todas las llamadas a la API de OMDb
// ⚠️ Reemplaza TU_API_KEY con tu clave real de omdbapi.com
const API_KEY = "670a737e";
const BASE_URL = "https://www.omdbapi.com";

// Busca películas por texto
export const searchMovies = async (query) => {
  try {
    const response = await fetch(
      `${BASE_URL}/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`,
    );

    // Si la respuesta HTTP falla (ej: sin internet)
    if (!response.ok) {
      throw new Error("Error de red al conectar con el servidor");
    }

    const data = await response.json();

    // OMDb devuelve Response:"False" cuando no encuentra resultados
    if (data.Response === "False") {
      return { success: false, error: data.Error, movies: [] };
    }

    return { success: true, movies: data.Search };
  } catch (error) {
    // Captura errores de red o conexión
    return {
      success: false,
      error: "No se pudo conectar. Revisa tu conexión a internet.",
      movies: [],
    };
  }
};

// Obtiene el detalle completo de una película por su ID (imdbID)
export const getMovieDetail = async (imdbID) => {
  try {
    const response = await fetch(
      `${BASE_URL}/?apikey=${API_KEY}&i=${imdbID}&plot=full`,
    );

    if (!response.ok) {
      throw new Error("Error de red");
    }

    const data = await response.json();

    if (data.Response === "False") {
      return { success: false, error: data.Error };
    }

    return { success: true, movie: data };
  } catch (error) {
    return {
      success: false,
      error: "No se pudo cargar el detalle de la película.",
    };
  }
};

// Agrega esta función al final del archivo
export const getMoviePoster = async (imdbID) => {
  try {
    const response = await fetch(`${BASE_URL}/?apikey=${API_KEY}&i=${imdbID}`);
    const data = await response.json();
    if (data.Response === "True" && data.Poster !== "N/A") {
      return data.Poster;
    }
    return null;
  } catch {
    return null;
  }
};
