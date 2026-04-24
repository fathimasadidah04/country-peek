import { useState } from "react";
import SearchBar from "../components/SearchBar";

function Home() {
  const [query, setQuery] = useState("");

  return (
    <div className="home">
      <SearchBar query={query} onQueryChange={setQuery} />
      <p>Start searching to explore countries.</p>

      {query && <p>Searching for: {query}</p>}
    </div>
  );
}

export default Home;