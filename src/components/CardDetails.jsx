import "./CardDetails.css";
import thermometerCold from "../assets/thermometer_cold.png";
import thermometerHot from "../assets/thermometer_hot.png";
import humidity from "../assets/humidity.png";
import wind from "../assets/wind.png";
import pressure from "../assets/pressure.png";
import visibility from "../assets/visibility.png";

function CardDetails({ weather }) {
  if (!weather) {
    return (
      <div className="card" id="card-details">
        <p>Conditions actuelles</p>
      </div>
    );
  }

  const details = [
    {
      label: "Min",
      value: `${Math.round(weather.main.temp_min)}°C`,
      icon: thermometerCold,
    },
    {
      label: "Max",
      value: `${Math.round(weather.main.temp_max)}°C`,
      icon: thermometerHot,
    },
    {
      label: "Humidité",
      value: `${weather.main.humidity}%`,
      icon: humidity,
    },
    {
      label: "Vent",
      value: `${Math.round(weather.wind.speed * 3.6)}\u00A0km/h`,
      icon: wind,
    },
    {
      label: "Pression",
      value: `${weather.main.pressure}\u00A0hPa`,
      icon: pressure,
    },
    {
      label: "Visibilité",
      value: `${(weather.visibility / 1000).toFixed(1)} km`,
      icon: visibility,
    },
  ];

  return (
    <div className="card" id="card-details">
      <p className="text-xl font-bold">Conditions actuelles</p>
      <div id="details-row">
        {details.map((detail) => (
          <div key={detail.label} className="card detail-card">
            <div className="detail-text">
              <p className="text-xl font-bold">{detail.value}</p>
              <p>{detail.label}</p>
            </div>
            <img src={detail.icon} alt={detail.label} className="detail-icon" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default CardDetails;
