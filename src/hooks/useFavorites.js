import { useState } from "react";

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  });

  function addFavorites(city) {
    if (favorites.length >= 5) return; // limite à 5
    const updated = [...favorites, city];
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  }

  function removeFavorite(lat, lon) {
    //const updated = favorites.filter((f) => !(f.lat === lat && f.lon == lon));
    const updated = favorites.filter(
      (f) => !(Math.abs(f.lat - lat) < 0.01 && Math.abs(f.lon - lon) < 0.01),
    );
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  }

  function isFavorite(lat, lon) {
    //return favorites.some((f) => f.lat === lat && f.lon === lon);
    return favorites.some(
      (f) => Math.abs(f.lat - lat) < 0.01 && Math.abs(f.lon - lon) < 0.01,
    );
  }

  function toggleFavorite(city) {
    if (isFavorite(city.lat, city.lon)) {
      removeFavorite(city.lat, city.lon);
    } else {
      addFavorites(city);
    }
  }

  return { favorites, toggleFavorite, isFavorite };
}
