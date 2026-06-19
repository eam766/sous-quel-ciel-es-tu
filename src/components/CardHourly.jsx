import { useState, useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./CardForecast.css";
import "./CardHourly.css";
import { getWeatherIcon } from "../utils/weatherIcons";
import { getLocalTimeFromTimestamp } from "../utils/localTime";

const CARDS_VISIBLE = 6;

function CardHourly({ forecast }) {
  const [startIndex, setStartIndex] = useState(0);
  const [cardWidth, setCardWidth] = useState(0);
  const viewportRef = useRef(null);
  const firstCardRef = useRef(null);

  useEffect(() => {
    if (!viewportRef.current) return;

    const observer = new ResizeObserver(() => {
      const gap = 12;
      const viewportWidth = viewportRef.current.offsetWidth;

      setCardWidth(
        (viewportWidth - gap * (CARDS_VISIBLE - 1)) / CARDS_VISIBLE + gap,
      );
    });

    observer.observe(viewportRef.current);
    return () => observer.disconnect();
  }, [forecast]);

  useEffect(() => {
    setStartIndex(0);
  }, [forecast]);

  if (!forecast) {
    return (
      <div className="card grow">
        <p>Prévisions horaires</p>
      </div>
    );
  }

  const hourlyForecast = forecast.list;
  const maxIndex = hourlyForecast.length - CARDS_VISIBLE;

  function handlePrev() {
    setStartIndex((prev) => Math.max(prev - 1, 0));
  }

  function handleNext() {
    setStartIndex((prev) => Math.min(prev + 1, maxIndex));
  }

  return (
    <div className="card grow" id="hourly-card">
      <p className="text-xl font-bold">Prévisions horaires</p>
      <div id="hourly-carousel">
        <button
          className="hourly-arrow"
          onClick={handlePrev}
          disabled={startIndex === 0}
        >
          <ChevronLeft size={28} />
        </button>

        <div id="hourly-viewport" ref={viewportRef}>
          <div
            id="forecast-row"
            style={{
              transform: `translateX(-${startIndex * cardWidth}px)`,
              transition: "transform 0.4s ease",
            }}
          >
            {hourlyForecast.map((item, index) => {
              const localDate = getLocalTimeFromTimestamp(
                item.dt,
                forecast.city.timezone,
              );

              const weatherIcon = getWeatherIcon(
                item.weather[0].id,
                item.dt,
                forecast.city.timezone,
              );

              return (
                <div
                  key={item.dt}
                  ref={index === 0 ? firstCardRef : null}
                  className="card forecast-card"
                >
                  <p className="text-lg">
                    {localDate.toLocaleDateString("fr-CA", {
                      weekday: "short",
                      timeZone: "UTC",
                    })}
                  </p>
                  <p className="text-lg">
                    {localDate.toLocaleTimeString("fr-CA", {
                      hour: "2-digit",
                      minute: "2-digit",
                      timeZone: "UTC",
                    })}
                  </p>
                  <br />
                  <img
                    src={weatherIcon}
                    alt="météo"
                    id="weather-icon-forecast"
                  />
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

        <button
          className="hourly-arrow"
          onClick={handleNext}
          disabled={startIndex >= maxIndex}
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </div>
  );
}

export default CardHourly;
