import "./CardForecast.css";
import { getWeatherIcon } from "../utils/weatherIcons";

function CardForecast({ forecast }) {
  if (!forecast) {
    return (
      <div className="card grow">
        <p>Prévisions pour les 5 prochains jours</p>
      </div>
    );
  }

  // On garde seulement une entrée par jour (à midi)
  const dailyForecast = forecast.list.filter((item) =>
    item.dt_txt.includes("12:00:00"),
  );

  return (
    <div className="card grow">
      <p className="text-xl font-bold">Prévisions pour les 5 prochains jours</p>
      <div id="forecast-row">
        {dailyForecast.map((item) => {
          const weatherIcon = getWeatherIcon(
            item.weather[0].id,
            item.weather[0].icon,
          );

          return (
            <div key={item.dt} className="card forecast-card">
              <p className="text-lg">
                {new Date(item.dt_txt).toLocaleDateString("fr-CA", {
                  weekday: "short",
                })}
              </p>
              <p className="text-lg">
                {new Date(item.dt_txt).toLocaleDateString("fr-CA", {
                  day: "numeric",
                  month: "long",
                })}
              </p>
              <br />
              <img src={weatherIcon} alt="météo" id="weather-icon-forecast" />
              <br />
              <p className="text-4xl">{Math.round(item.main.temp)}°C</p>
              <br />
              <p className="text-sm">
                Ressentie {Math.round(item.main.feels_like)}°C
              </p>
              <p className="text-base">{item.weather[0].description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CardForecast;
