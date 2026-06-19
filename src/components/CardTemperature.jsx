import "./CardTemperature.css";
import FavoriteButton from "./FavoriteButton";
import { getWeatherIcon } from "../utils/weatherIcons";
import { getLocalTime } from "../utils/localTime";

function CardTemperature({
  weather,
  cityDetails,
  isFavorite,
  onToggleFavorite,
}) {
  if (!weather) {
    return (
      <div id="left-column">
        <div className="card">
          <p>Entrer une ville pour commencer</p>
        </div>
      </div>
    );
  }

  const city = {
    name: cityDetails?.name || weather.name,
    state: cityDetails?.state || null,
    country: cityDetails?.country || weather.sys.country,
    lat: weather.coord.lat,
    lon: weather.coord.lon,
  };

  const weatherIcon = getWeatherIcon(
    weather.weather[0].id,
    weather.dt,
    weather.timezone,
  );

  const localTime = getLocalTime(weather.timezone);

  return (
    <div id="left-column">
      <div className="card" id="city-card">
        <p id="city-name">
          {cityDetails?.name || weather.name}
          {cityDetails?.state ? `, ${cityDetails.state}` : ""},{" "}
          {cityDetails?.country || weather.sys.country}
        </p>

        <FavoriteButton
          city={city}
          isFavorite={isFavorite}
          onToggle={onToggleFavorite}
        />
      </div>
      <div className="card text-right">
        <p className="text-base">
          {localTime.toLocaleString("fr-CA", {
            day: "numeric",
            month: "long",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
        <br />
        <div id="temp-row">
          <img src={weatherIcon} alt="météo" id="weather-icon" />
          <p className="text-6xl font-bold">
            {Math.round(weather.main.temp)}°C
          </p>
        </div>
        <p className="text-sm">
          Ressentie {Math.round(weather.main.feels_like)}°C
        </p>

        <p className="text-lg">{weather.weather[0].description}</p>
      </div>
    </div>
  );
}

export default CardTemperature;
