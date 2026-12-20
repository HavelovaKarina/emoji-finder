import EmojiFinder from "./components/EmojiFinder";
import "./App.css";

function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Emoji Finder</h1>
          <p className="hero-subtitle">Find emoji by keywords</p>
        </div>
      </header>

      <EmojiFinder />
    </div>
  );
}

export default App;