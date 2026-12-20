import axios from "axios";

export interface IEmojiItem {
  title: string;
  emoji: string;
  keywords: string;
}

const API_URL = "http://localhost:3000/api/emojis";

export const getEmojis = async (query?: string): Promise<IEmojiItem[]> => {
  try {
    const params = query && query.trim() ? { q: query.trim() } : undefined;
    const response = await axios.get<IEmojiItem[]>(API_URL, { params });
    return response.data;
  } catch (error) {
    console.error("Ошибка при запросе к API:", error);
    throw error;
  }
};