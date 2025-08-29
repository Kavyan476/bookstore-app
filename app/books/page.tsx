"use client";
import React, { useState, useEffect } from "react";
import { useGetBooksQuery } from "../../lib/store/booksApi";
import BookCardClickable from "../../components/BookCardClickable";
import Controls from "../../components/Controls";
import Pagination from "../../components/Pagination";
import { BOOKS } from "../../lib/data";

const allGenres = Array.from(new Set(BOOKS.flatMap(b => b.genres)));

const BooksPage: React.FC = () => {
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("rating_desc");
  const [page, setPage] = useState(1);
  const limit = 12;

  const { data, isLoading, isError, refetch } = useGetBooksQuery(
    { q, genre, sort, page, limit },
    { refetchOnMountOrArgChange: true }
  );

  // Force refetch on mount to ensure fresh data after navigation
  useEffect(() => {
    refetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleControlsChange = (changes: Partial<{ q: string; genre: string; sort: string }>) => {
    if (changes.q !== undefined) setQ(changes.q);
    if (changes.genre !== undefined) setGenre(changes.genre);
    if (changes.sort !== undefined) setSort(changes.sort);
    setPage(1); // Reset to first page on filter/search/sort change
  };

  return (
    <main className="max-w-l mx-auto p-4">
      <h1 className="text-2l font-bold mb-4 text-gray-500">Browse Books</h1>
      <Controls q={q} genre={genre} sort={sort} genres={allGenres} onChange={handleControlsChange} />
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {Array.from({ length: limit }).map((_, i) => (
            <div key={i} className="bg-gray-100 animate-pulse h-32 rounded" />
          ))}
        </div>
      ) : isError ? (
        <div className="text-red-600">Failed to load books.</div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {data?.items.map((book: import("../../lib/types").Book) => (
              <BookCardClickable key={book.id} book={book} />
            ))}
          </div>
          <Pagination page={data?.page ?? 1} total={data?.total ?? 0} limit={data?.limit ?? limit} onPageChange={setPage} />
        </>
      )}
    </main>
  );
};

export default BooksPage;
