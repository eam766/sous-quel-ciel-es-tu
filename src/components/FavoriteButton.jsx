import { Heart } from "lucide-react";
import { useState } from "react";
import "./FavoriteButton.css";

function FavoriteButton({ city, isFavorite, onToggle }) {
  const [animate, setAnimate] = useState(false);

  function handleClick() {
    if (!isFavorite) {
      setAnimate(true);
      setTimeout(() => setAnimate(false), 600);
    }
    onToggle(city);
  }

  return (
    <div className={`favorite-wrapper ${animate ? "burst" : ""}`}>
      <Heart
        className={`favorite-btn ${isFavorite ? "favorite-active" : ""}`}
        size={20}
        onClick={handleClick}
        fill={isFavorite ? "currentColor" : "none"}
      />
    </div>
  );
}

export default FavoriteButton;
