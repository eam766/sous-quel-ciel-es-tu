import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { getCurrentWeatherByCoords } from "../services/weatherService";
import "./FavoriteCard.css";

function FavoriteCard({ favorite }) {
  const navigate = useNavigate();
  const [temp, setTemp] = useState(null);

  useEffect(() => {
    async function fetchTemp() {
      try {
        const data = await getCurrentWeatherByCoords(
          favorite.lat,
          favorite.lon,
        );
        setTemp(Math.round(data.main.temp));
      } catch {
        setTemp(null);
      }
    }
    fetchTemp();
  }, [favorite.lat, favorite.lon]);

  function handleClick() {
    navigate(`/weather/${favorite.lat}/${favorite.lon}`, {
      state: {
        name: favorite.name,
        state: favorite.state,
        country: favorite.country,
      },
    });
  }

  return (
    <div className="favorite-card" onClick={handleClick}>
      <div>
        <p className="favorite-card-name">{favorite.name}</p>
        <p className="favorite-card-region">
          {favorite.state ? `${favorite.state}, ` : ""}
          {favorite.country}
        </p>
      </div>

      {temp !== null && <p className="favorite-card-temp">{temp}°C</p>}
    </div>
  );
}

export default FavoriteCard;
