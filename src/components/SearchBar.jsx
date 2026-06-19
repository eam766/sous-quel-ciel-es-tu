import { Search, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { getCitySuggestions } from "../services/weatherService";
import "./SearchBar.css";

function SearchBar({ onSearch, variant = "default" }) {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isSelecting, setIsSelecting] = useState(false);
  const wrapperRef = useRef(null);
  const timerRef = useRef(null);

  // Fermer la liste si on clique ailleurs
  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowSuggestions(false);
        // On retire setSuggestions([]) ici
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Cherche les suggestions au fur et à mesure
  useEffect(() => {
    if (isSelecting) return;

    if (city.trim().length < 3) {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    // Annule le timer précédent
    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(async () => {
      try {
        const results = await getCitySuggestions(city);
        if (results.length > 0) {
          setSuggestions(results);
          setShowSuggestions(true);
        } else {
          setSuggestions([]);
          setShowSuggestions(false);
        }
      } catch {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 400);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [city, isSelecting]);

  function handleSelect(suggestion) {
    setCity("");
    setSuggestions([]);
    setShowSuggestions(false);
    setIsSelecting(true);
    onSearch({
      lat: suggestion.lat,
      lon: suggestion.lon,
      name: suggestion.name,
      state: suggestion.state || null,
      country: suggestion.country,
    });
    setTimeout(() => setIsSelecting(false), 500);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSelect(suggestions[0]);
    } else if (city.trim() && suggestions.length > 0) {
      onSearch(city);
      setCity("");
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }

  function handleClear() {
    setCity("");
    setSuggestions([]);
    setShowSuggestions(false);
  }

  function handleChange(e) {
    const value = e.target.value;
    setCity(value);
    if (value.trim().length < 3) {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }

  const isHome = variant === "home";

  return (
    <div
      ref={wrapperRef}
      className={isHome ? "search-container-home" : "search-container"}
    >
      <form
        onSubmit={handleSubmit}
        className={isHome ? "search-wrapper-home" : "search-wrapper"}
      >
        <Search
          className={isHome ? "search-icon-home" : "search-icon"}
          size={isHome ? 20 : 16}
        />
        <input
          type="text"
          placeholder="Entrer une ville"
          className={isHome ? "search-input-home" : "search-input"}
          value={city}
          onChange={handleChange}
          onFocus={() => {
            if (city.trim().length >= 3 && suggestions.length > 0) {
              setShowSuggestions(true);
            }
          }}
        />
        {city && (
          <X
            className={isHome ? "search-clear-home" : "search-clear"}
            size={isHome ? 20 : 16}
            onClick={handleClear}
          />
        )}
      </form>

      {showSuggestions && suggestions.length > 0 && (
        <ul className={isHome ? "suggestions-list-home" : "suggestions-list"}>
          {suggestions.map((s, index) => (
            <li
              key={index}
              className="suggestion-item"
              onMouseDown={(e) => {
                e.preventDefault();
                handleSelect(s);
              }}
            >
              <span className="suggestion-city">{s.name}</span>
              <span className="suggestion-region">
                {s.state ? `${s.state}, ` : ""}
                {s.country}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
