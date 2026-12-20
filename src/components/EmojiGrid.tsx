import type { EmojiItem } from "../data/emojis";
import EmojiCard from "./EmojiCard";

type EmojiGridProps = {
  items: EmojiItem[];
};

function EmojiGrid({ items }: EmojiGridProps) {
  if (items.length === 0) {
    return <p className="empty-message">Ничего не найдено</p>;
  }

  return (
    <div className="emoji-grid">
      {items.map((item, index) => (
        <EmojiCard key={`${item.title}-${index}`} item={item} />
      ))}
    </div>
  );
}

export default EmojiGrid;