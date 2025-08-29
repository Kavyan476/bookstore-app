
"use client";
import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useGetBookQuery, usePatchBookMutation } from "../../../lib/store/booksApi";

// Favorite toggle button with optimistic update and toast
const FavoriteToggleButton: React.FC<{ book: { id: string; favorite: boolean } }> = ({ book }) => {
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


const BookDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: book, isLoading, isError } = useGetBookQuery(id);

  if (isLoading) {
    return (
      <main className="max-w-xl mx-auto p-4">
        <div className="animate-pulse bg-gray-100 h-64 w-full rounded mb-4" />
        <div className="h-6 bg-gray-100 rounded w-1/2 mb-2" />
        <div className="h-4 bg-gray-100 rounded w-1/3 mb-2" />
        <div className="h-4 bg-gray-100 rounded w-1/4 mb-2" />
        <div className="h-4 bg-gray-100 rounded w-1/2 mb-2" />
      </main>
    );
  }
  if (isError || !book) {
    return <main className="max-w-xl mx-auto p-4 text-red-600">Book not found.</main>;
  }
  return (
    <main className="max-w-xl mx-auto p-4">
  <button onClick={() => router.replace('/books')} className="mb-4 text-blue-600 underline" aria-label="Back to list">← Back</button>
      <div className="flex flex-col items-center gap-4">
        <img src={book.cover} alt={book.title} className="w-48 h-64 object-cover rounded shadow" />
        <h1 className="text-2xl font-bold">{book.title}</h1>
        <div className="text-lg text-gray-700">{book.author} • {book.year}</div>
        <div className="text-md">Rating: {book.rating}</div>
        <div className="flex gap-2 flex-wrap">
          {book.genres.map((g: string) => (
            <span key={g} className="bg-gray-200 rounded px-2 py-1 text-xs">{g}</span>
          ))}
        </div>
        <p className="mt-2 text-gray-800 text-sm">{book.description}</p>
        <FavoriteToggleButton book={book} />
      </div>
    </main>
  );
};

export default BookDetailPage;
