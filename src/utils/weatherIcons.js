import sun from "../assets/sun.gif";
import few_clouds from "../assets/few_clouds_2.gif";
import clouds from "../assets/clouds.gif";
import fog from "../assets/fog.gif";
import rain from "../assets/rain.gif";
import light_rain from "../assets/light_rain.gif";
import thunderstorm from "../assets/thunderstorm.gif";
import snow from "../assets/snow.gif";
import moon from "../assets/moon_2.gif";
import moon_clouds from "../assets/moon_clouds_2.gif";

export function getWeatherIcon(weatherCode, dt, timezoneOffset) {
  const localHour = getLocalHour(dt, timezoneOffset);
  const isNight = localHour < 6 || localHour >= 20;
  const code = Math.floor(weatherCode / 100);

  // Orage
  if (code === 2) return thunderstorm;

  // Bruine
  if (code === 3 || weatherCode === 500) return light_rain;

  // Pluie
  if (code === 5) return rain;

  // Neige
  if (code === 6) return snow;

  // Brume / Brouillard
  if (code === 7) return fog;

  // Ciel dégagé
  if (weatherCode === 800) {
    return isNight ? moon : sun;
  }

  // Quelques nuages (peu nuageux)
  if (weatherCode === 801) {
    return isNight ? moon_clouds : few_clouds;
  }

  // Nuageux / très nuageux
  if (weatherCode === 802 || weatherCode === 803 || weatherCode === 804) {
    return isNight ? moon_clouds : clouds;
  }

  // Par défaut
  return isNight ? moon : sun;
}

function getLocalHour(dt, timezoneOffset) {
  const utcMs = dt * 1000;
  const localMs = utcMs + timezoneOffset * 1000;
  return new Date(localMs).getUTCHours();
}
