import type { IEmojiItem } from "../api/emojiApi";
import EmojiCard from "./EmojiCard";

type EmojiGridProps = {
  items: IEmojiItem[];
};

function EmojiGrid({ items }: EmojiGridProps) {
  if (items.length === 0) {
    return <p className="empty-message">Эмодзи не найдены</p>;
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