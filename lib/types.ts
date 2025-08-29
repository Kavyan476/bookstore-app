export type Book = {
  id: string;
  title: string;
  author: string;
  year: number;
  rating: number; // 0–5
  genres: string[];
  description: string;
  cover: string; // URL or data path
  favorite: boolean;
};
