import clear from "../assets/clear_bckg.png";
import clearNight from "../assets/clear_night_bckg.png";
import cloudy from "../assets/cloudy_bckg.png";
import cloudyNight from "../assets/cloudy_night_bckg.png";
import foggy from "../assets/foggy_bckg.png";
import rain from "../assets/rain_bckg.png";
import snowy from "../assets/Snowy_bckg.png";
import snowyNight from "../assets/Snowy_night_bckg.png";
import thunderstorm from "../assets/thunderstorm_bckg.png";

export function getWeatherBackground(weatherCode, dt, timezoneOffset) {
  const localHour = getLocalHour(dt, timezoneOffset);
  const isNight = localHour < 6 || localHour >= 20;
  const code = Math.floor(weatherCode / 100);

  // Orage
  if (code === 2) {
    return isNight ? cloudyNight : thunderstorm;
  }

  // Bruine ou pluie
  if (code === 3 || code === 5) {
    return isNight ? cloudyNight : rain;
  }

  // Neige
  if (code === 6) {
    return isNight ? snowyNight : snowy;
  }

  // Brume / Brouillard
  if (code === 7) {
    return isNight ? cloudyNight : foggy;
  }

  // Ciel dégagé
  if (weatherCode === 800) {
    return isNight ? clearNight : clear;
  }

  // Nuageux (peu nuageux à très nuageux)
  if (
    weatherCode === 801 ||
    weatherCode === 802 ||
    weatherCode === 803 ||
    weatherCode === 804
  ) {
    return isNight ? cloudyNight : cloudy;
  }

  return isNight ? clearNight : clear;
}

function getLocalHour(dt, timezoneOffset) {
  const utcMs = dt * 1000;
  const localMs = utcMs + timezoneOffset * 1000;
  return new Date(localMs).getUTCHours();
}
