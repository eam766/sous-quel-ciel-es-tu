import "./Weather.css";
import { useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { House } from "lucide-react";
import { useWeather } from "../hooks/useWeather";
import { useFavorites } from "../hooks/useFavorites";
import FavoriteCard from "../components/FavoriteCard";
import SearchBar from "../components/SearchBar";
import CardTemperature from "../components/CardTemperature";
import CardForecast from "../components/CardForecast";
import CardDetails from "../components/CardDetails";
import { getWeatherBackground } from "../utils/weatherBackgrounds";
import LoadingBar from "../components/LoadingBar";
import CardHourly from "../components/CardHourly";
import Footer from "../components/Footer";
import location_heart from "../assets/location_heart.png";

function Weather() {
  const { lat, lon } = useParams();
  const { state: locationState } = useLocation();
  const navigate = useNavigate();
  const { weather, forecast, cityDetails, searchCity, loading } = useWeather();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  console.log("toggleFavorite:", toggleFavorite);

  useEffect(() => {
    searchCity({
      lat: parseFloat(lat),
      lon: parseFloat(lon),
      name: locationState?.name || null,
      state: locationState?.state || null,
      country: locationState?.country || null,
    });
  }, [lat, lon]);

  function handleSearch({ lat, lon, name, state, country }) {
    navigate(`/weather/${lat}/${lon}`, { state: { name, state, country } });
  }

  const currentIsFavorite = weather
    ? isFavorite(weather.coord.lat, weather.coord.lon)
    : false;

  const backgroundImage = weather
    ? getWeatherBackground(weather.weather[0].id, weather.weather[0].icon)
    : null;

  return (
    <div
      id="background"
      style={
        backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}
      }
    >
      <LoadingBar loading={loading} />
      <div id="nav-bar">
        <House className="home-link" size={30} onClick={() => navigate("/")} />
        <SearchBar onSearch={handleSearch} />
      </div>

      {favorites.length > 0 && (
        <div id="weather-favorites">
          <div id="weather-favorites-row">
            <div id="weather-favorites-header">
              <img src={location_heart} alt="" id="logo-favorite" />
            </div>
            {favorites.slice(0, 5).map((fav, index) => (
              <FavoriteCard key={index} favorite={fav} />
            ))}
          </div>
        </div>
      )}
      <div id="main-content">
        <CardTemperature
          weather={weather}
          cityDetails={cityDetails}
          isFavorite={currentIsFavorite}
          onToggleFavorite={toggleFavorite}
        />
        <CardForecast forecast={forecast} />
      </div>
      <CardDetails weather={weather} />
      <CardHourly forecast={forecast} />
      <Footer />
    </div>
  );
}

export default Weather;
