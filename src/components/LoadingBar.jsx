import "./LoadingBar.css";

function LoadingBar({ loading }) {
  if (!loading) return null;

  return (
    <div id="loading-bar-container">
      <div id="loading-bar"></div>
    </div>
  );
}

export default LoadingBar;
