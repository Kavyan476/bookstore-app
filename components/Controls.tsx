import React from "react";

interface ControlsProps {
  q: string;
  genre: string;
  sort: string;
  genres: string[];
  onChange: (changes: Partial<{ q: string; genre: string; sort: string }>) => void;
}

const Controls: React.FC<ControlsProps> = ({ q, genre, sort, genres, onChange }) => (
  <form className="flex flex-wrap gap-2 mb-4" role="search" aria-label="Book search controls" onSubmit={e => e.preventDefault()}>
    <input
      type="search"
      value={q}
      onChange={e => onChange({ q: e.target.value })}
      placeholder="Search by title or author"
      className="border rounded px-2 py-1"
      aria-label="Search books"
    />
    <select
      value={genre}
      onChange={e => onChange({ genre: e.target.value })}
      className="border rounded px-2 py-1"
      aria-label="Filter by genre"
    >
      <option value="">All genres</option>
      {genres.map(g => (
        <option key={g} value={g}>{g}</option>
      ))}
    </select>
    <select
      value={sort}
      onChange={e => onChange({ sort: e.target.value })}
      className="border rounded px-2 py-1"
      aria-label="Sort books"
    >
      <option value="rating_desc">Rating (desc)</option>
      <option value="year_desc">Year (desc)</option>
    </select>
  </form>
);

export default Controls;
