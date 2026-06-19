import { useNavigate } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import FavoriteCard from "../components/FavoriteCard";
import { useFavorites } from "../hooks/useFavorites";
import "./Home.css";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();
  const { favorites } = useFavorites();

  function handleSearch({ lat, lon, name, state, country }) {
    navigate(`/weather/${lat}/${lon}`, { state: { name, state, country } });
  }

  return (
    <div id="home-background">
      <div id="home-content">
        <h1 id="home-title">Sous quel ciel es-tu ?</h1>
        <SearchBar onSearch={handleSearch} variant="home" />
        {favorites.length > 0 && (
          <div id="home-favorites">
            <p id="home-favorites-title">Mes favoris</p>
            <div id="home-favorites-row">
              {favorites.map((fav, index) => (
                <FavoriteCard key={index} favorite={fav} />
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default Home;
