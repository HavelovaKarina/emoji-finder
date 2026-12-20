import type { EmojiItem } from "../data/emojis";

type EmojiCardProps = {
  item: EmojiItem;
};

function EmojiCard({ item }: EmojiCardProps) {
  return (
    <article className="emoji-card">
      <div className="emoji-symbol">{item.symbol}</div>
      <h2 className="emoji-title">{item.title}</h2>
      <p className="emoji-keywords">{item.keywords.join(", ")}</p>
    </article>
  );
}

export default EmojiCard;