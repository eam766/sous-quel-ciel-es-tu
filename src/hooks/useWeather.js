import { useState } from "react";
import {
  getCurrentWeatherByCoords,
  getForecastByCoords,
} from "../services/weatherService";

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [cityDetails, setCityDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function searchCity({ lat, lon, name, state, country }) {
    setLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeatherByCoords(lat, lon),
        getForecastByCoords(lat, lon),
      ]);

      setWeather(weatherData);
      setForecast(forecastData);
      setCityDetails({ name, state: state || null, country });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return { weather, forecast, cityDetails, loading, error, searchCity };
}
