import React from "react";
import type { Book } from "../lib/types";
import FavoriteButton from "./FavoriteButton";

interface BookCardProps {
  book: Book;
  onFavorite?: (id: string, favorite: boolean) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onFavorite }) => (
  <div className="bg-white rounded shadow p-3 flex flex-col items-center gap-2" tabIndex={0} aria-label={`Book: ${book.title}`}>
    <img src={book.cover} alt={book.title} className="w-12 h-12 object-cover rounded" />
    <div className="text-sm font-bold">{book.title}</div>
    <div className="text-xs text-gray-600">{book.author} • {book.year}</div>
    <div className="text-xs">Rating: {book.rating}</div>
    <FavoriteButton bookId={book.id} favorite={book.favorite} />
  </div>
);

export default BookCard;
