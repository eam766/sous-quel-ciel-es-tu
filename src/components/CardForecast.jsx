import "./CardForecast.css";
import { getWeatherIcon } from "../utils/weatherIcons";
import { getLocalTimeFromTimestamp } from "../utils/localTime";

function CardForecast({ forecast }) {
  if (!forecast) {
    return (
      <div className="card grow">
        <p>Prévisions pour les 5 prochains jours</p>
      </div>
    );
  }

  const timezone = forecast.city.timezone;

  // Regroupe les tranches par jour (heure locale)
  const groupedByDay = {};
  forecast.list.forEach((item) => {
    const localDate = getLocalTimeFromTimestamp(item.dt, timezone);
    const dayKey = localDate.toISOString().slice(0, 10); // YYYY-MM-DD

    const hourDiff = Math.abs(localDate.getUTCHours() - 12);

    if (
      !groupedByDay[dayKey] ||
      hourDiff <
        Math.abs(
          getLocalTimeFromTimestamp(
            groupedByDay[dayKey].dt,
            timezone,
          ).getUTCHours() - 12,
        )
    ) {
      groupedByDay[dayKey] = item;
    }
  });

  const dailyForecast = Object.values(groupedByDay).slice(0, 5);

  return (
    <div className="card grow">
      <p className="text-xl font-bold">Prévisions pour les 5 prochains jours</p>
      <div id="forecast-row">
        {dailyForecast.map((item) => {
          const localDate = getLocalTimeFromTimestamp(item.dt, timezone);

          const weatherIcon = getWeatherIcon(
            item.weather[0].id,
            item.dt,
            timezone,
          );

          return (
            <div key={item.dt} className="card forecast-card">
              <p className="text-lg">
                {localDate.toLocaleDateString("fr-CA", {
                  weekday: "short",
                  timeZone: "UTC",
                })}
              </p>
              <p className="text-lg">
                {localDate.toLocaleDateString("fr-CA", {
                  day: "numeric",
                  month: "long",
                  timeZone: "UTC",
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
