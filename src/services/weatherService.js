const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";
const GEO_URL = "https://api.openweathermap.org/geo/1.0";

function removeAccents(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export async function getCitySuggestions(query) {
  const normalizedQuery = removeAccents(query.trim());
  const encodedQuery = encodeURIComponent(normalizedQuery);

  const response = await fetch(
    `${GEO_URL}/direct?q=${encodedQuery}&limit=10&appid=${API_KEY}`,
  );

  if (!response.ok) {
    throw new Error("Erreur de recherche");
  }

  const results = await response.json();

  // Filtre les résultats qui commencent par la requête
  return results.filter((city) =>
    removeAccents(city.name.toLowerCase()).startsWith(
      normalizedQuery.toLowerCase(),
    ),
  );
}

export async function getCurrentWeatherByCoords(lat, lon) {
  const response = await fetch(
    `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=fr`,
  );

  if (!response.ok) {
    throw new Error("Ville introuvable");
  }

  return response.json();
}

export async function getForecastByCoords(lat, lon) {
  const response = await fetch(
    `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=fr`,
  );

  if (!response.ok) {
    throw new Error("Ville introuvable");
  }

  return response.json();
}
