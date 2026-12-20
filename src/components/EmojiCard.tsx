import type { IEmojiItem } from "../api/emojiApi";

type EmojiCardProps = {
  item: IEmojiItem;
};

function EmojiCard({ item }: EmojiCardProps) {
  return (
    <article className="emoji-card">
      <div className="emoji-symbol">{item.emoji}</div>
      <h2 className="emoji-title">{item.title}</h2>
      <p className="emoji-keywords">{item.keywords}</p>
    </article>
  );
}

export default EmojiCard;