import { useState } from "react";
import SearchBar from "../components/SearchBar";
import CountryCard from "../components/CountryCard";
import FilterBar from "../components/FilterBar";
import "../styles/App.css";

function Home() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] =
    useState(false);
  const [error, setError] =
    useState("");

  const [region, setRegion] =
    useState("All");

  const [sortBy, setSortBy] =
    useState("");

  async function handleSearch(
    query
  ) {
    if (!query) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://restcountries.com/v3.1/name/${query}`
      );

      if (!res.ok) {
        throw new Error(
          "Country not found"
        );
      }

      const data =
        await res.json();

      setCountries(data);
    } catch (err) {
      setError(err.message);
      setCountries([]);
    } finally {
      setLoading(false);
    }
  }

  const displayed = [
    ...countries,
  ]
    .filter(
      (country) =>
        region === "All" ||
        country.region === region
    )
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.common.localeCompare(
          b.name.common
        );
      }

      if (
        sortBy ===
        "population"
      ) {
        return (
          b.population -
          a.population
        );
      }

      return 0;
    });

  return (
    <div className="home">
      <SearchBar
        onSearch={
          handleSearch
        }
      />

      <FilterBar
        region={region}
        onRegionChange={
          setRegion
        }
        sortBy={sortBy}
        onSortChange={
          setSortBy
        }
      />

      {loading && (
        <p>Loading...</p>
      )}

      {error && (
        <p>{error}</p>
      )}

      {!loading &&
        displayed.length >
          0 && (
          <div className="cards-grid">
            {displayed.map(
              (
                country
              ) => (
                <CountryCard
                  key={
                    country.cca3
                  }
                  country={
                    country
                  }
                />
              )
            )}
          </div>
        )}

      {!loading &&
        countries.length ===
          0 &&
        !error && (
          <p className="empty-text">
            Search for a
            country to
            begin.
          </p>
        )}
    </div>
  );
}

export default Home;