import { useEffect, useState } from "react";
import { getEmojis, type IEmojiItem } from "../api/emojiApi";
import SearchBar from "./SearchBar";
import EmojiGrid from "./EmojiGrid";

function EmojiFinder() {
  const [emojis, setEmojis] = useState<IEmojiItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getEmojis(searchTerm);
        if (!isCancelled) {
          setEmojis(data);
        }
      } catch (err) {
        console.error(err);
        if (!isCancelled) {
          setError(
            "Не удалось загрузить данные. Проверьте, запущен ли сервер (node app.js)."
          );
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isCancelled = true;
    };
  }, [searchTerm]);

  return (
    <>
      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <main className="main-content">
        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading-message">Загрузка эмодзи...</div>
        ) : (
          !error && <EmojiGrid items={emojis} />
        )}
      </main>
    </>
  );
}

export default EmojiFinder;