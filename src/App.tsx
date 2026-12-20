import { useState } from "react";
import { emojis } from "./data/emojis";
import SearchBar from "./components/SearchBar";
import EmojiGrid from "./components/EmojiGrid";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredEmojis = emojis.filter((item) => {
    if (!normalizedQuery) return true;
    const inTitle = item.title.toLowerCase().includes(normalizedQuery);
    const inKeywords = item.keywords.some((word) =>
      word.toLowerCase().includes(normalizedQuery)
    );
    return inTitle || inKeywords;
  });

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Emoji Finder</h1>
          <p className="hero-subtitle">Find emoji by keywords</p>
        </div>
        <SearchBar value={query} onChange={setQuery} />
      </header>

      <main className="main-content">
        <EmojiGrid items={filteredEmojis} />
      </main>
    </div>
  );
}

export default App;