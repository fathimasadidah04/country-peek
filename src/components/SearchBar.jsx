import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSearch(query);
  }

  return (
    <form
      className="search-bar"
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        placeholder="Search countries..."
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
        className="search-bar__input"
      />

      <button
        type="submit"
        className="search-bar__button"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;