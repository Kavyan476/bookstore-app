
import React, { useState } from "react";
import { usePatchBookMutation } from "../lib/store/booksApi";

interface FavoriteButtonProps {
  bookId: string;
  favorite: boolean;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ bookId, favorite }) => {
  const [patchBook, { isLoading, isError }] = usePatchBookMutation();
  const [showError, setShowError] = useState(false);

  const handleClick = async () => {
    setShowError(false);
    try {
      await patchBook({ id: bookId, favorite: !favorite }).unwrap();
    } catch {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    }
  };

  return (
    <>
      <button
        aria-label={favorite ? "Unmark as favorite" : "Mark as favorite"}
        className={`focus:outline-none focus:ring rounded px-2 py-1 text-xs ${favorite ? "bg-yellow-300" : "bg-gray-200"}`}
        onClick={e => {
          e.stopPropagation();
          e.preventDefault();
          handleClick();
        }}
        disabled={isLoading}
      >
        {favorite ? "★" : "☆"}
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

export default FavoriteButton;
