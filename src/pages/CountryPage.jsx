import { useParams, useNavigate } from "react-router-dom";
import useCountry from "../hooks/useCountry";
import "../styles/App.css";

function CountryPage() {
  const { code } = useParams();
  const navigate = useNavigate();

  const { country, loading, error } = useCountry(code);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;
  if (!country) return null;

  return (
    <div className="country-page">
      <button
        className="back-btn"
        onClick={() => navigate(-1)}
      >
        Back
      </button>

      <div className="country-page__layout">
        <img
          src={country.flags.svg}
          alt={country.name.common}
          className="country-page__flag"
        />

        <div>
          <h1>{country.name.common}</h1>
          <p>{country.name.official}</p>

          <p>
            Population:{" "}
            {country.population.toLocaleString()}
          </p>

          <p>Region: {country.region}</p>

          <p>Capital: {country.capital?.[0]}</p>
        </div>
      </div>
    </div>
  );
}

export default CountryPage;