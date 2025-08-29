import Link from "next/link";
import type { Book } from "../lib/types";
import { useState } from "react";
import { usePatchBookMutation } from "../lib/store/booksApi";

interface BookCardClickableProps {
  book: Book;
}



const FavoriteToggleButton: React.FC<{ book: Book }> = ({ book }) => {
  const [patchBook, { isLoading }] = usePatchBookMutation();
  const [showError, setShowError] = useState(false);

  const handleClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setShowError(false);
    try {
      await patchBook({ id: book.id, favorite: !book.favorite }).unwrap();
    } catch {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    }
  };

  return (
    <>
      <button
        aria-label={book.favorite ? "Unmark as favorite" : "Mark as favorite"}
        className={`focus:outline-none focus:ring rounded px-2 py-1 text-xs ${book.favorite ? "bg-yellow-300" : "bg-gray-200"}`}
        onClick={handleClick}
        disabled={isLoading}
      >
        {book.favorite ? "★" : "☆"}
      </button>
      {showError && (
        <div
          role="alert"
          className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-4 py-2 rounded shadow z-50"
        >
          Failed to update favorite. Please try again.
        </div>
      )}
    </>
  );
};


const BookCardClickable: React.FC<BookCardClickableProps> = ({ book }) => {
  return (
    <div className="bg-white rounded shadow p-3 flex flex-col items-center gap-2 focus:outline-none focus:ring">
      <Link
        href={`/books/${book.id}`}
        prefetch={true}
        className="w-full flex flex-col items-center"
        aria-label={`View details for ${book.title}`}
        tabIndex={0}
      >
        <img src={book.cover} alt={book.title} className="w-12 h-12 object-cover rounded" />
        <div className="text-sm font-bold">{book.title}</div>
        <div className="text-xs text-gray-600">{book.author} • {book.year}</div>
        <div className="text-xs">Rating: {book.rating}</div>
      </Link>
      <FavoriteToggleButton book={book} />
    </div>
  );
};

export default BookCardClickable;
