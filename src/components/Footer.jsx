import "./Footer.css";

function Footer() {
  return (
    <footer id="app-footer">
      <p>
        Sous quel ciel es-tu ? — Projet réalisé par Émilie Albert-Moisan dans le
        cadre de mon portfolio UX
      </p>
      <p>
        Données météo fournies par{" "}
        <a
          href="https://openweathermap.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          OpenWeatherMap
        </a>{" "}
        — {new Date().getFullYear()}
      </p>
    </footer>
  );
}

export default Footer;
