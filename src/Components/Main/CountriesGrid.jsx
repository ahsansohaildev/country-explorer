import { useMemo, useState } from "react";
import TopBar from "../Layout/TopBar";
import CountryCard from "./CountryCard";
import styles from "./CountriesGrid.module.css";
import SkeletonCard from "../Layout/SkeltonCard";
import Button from "../Layout/Button";
import useCountries from "../../hooks/useCountries";
import useDocumentMeta from "../../hooks/useDocumentMeta";


function CountriesGrid() {
  useDocumentMeta(
    "World Countries Explorer | Home",
    "Browse countries of the world with fast search, region filters, and detailed country pages."
  );
  const { countries, loading, error } = useCountries();

  const [searchValue, setSearchValue] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [visible, setVisible] = useState(12);

  function normalizeText(text) {
    return text.toLowerCase().trim();
  }

  const filteredCountries = useMemo(() => {
    const query = normalizeText(searchValue);

    let regionFiltered = countries.filter((country) => {
      return selectedRegion === "" || country.region === selectedRegion;
    });

    if (!query) {
      return [...regionFiltered].sort((a, b) =>
        a.name.common.localeCompare(b.name.common)
      );
    }

    const rankedResults = regionFiltered
      .map((country) => {
        const name = normalizeText(country.name.common);
        const words = name.split(/\s+/);

        let score = null;

        if (name === query) {
          score = 0;
        } else if (name.startsWith(query)) {
          score = 1;
        } else if (words.some((word) => word.startsWith(query))) {
          score = 2;
        } else if (name.includes(query)) {
          score = 3;
        }

        if (score === null) return null;

        return { country, score };
      })
      .filter(Boolean)
      .sort((a, b) => {
        if (a.score !== b.score) return a.score - b.score;
        return a.country.name.common.localeCompare(b.country.name.common);
      })
      .map((item) => item.country);

    return rankedResults;
  }, [countries, searchValue, selectedRegion]);

  const visibleCountries = filteredCountries.slice(0, visible);

  function handleSearchChange(value) {
    setSearchValue(value);
    setVisible(12);
  }

  function handleRegionChange(value) {
    setSelectedRegion(value);
    setVisible(12);
  }

  return (
    <>
      <TopBar
        searchValue={searchValue}
        onSearchChange={handleSearchChange}
        selectedRegion={selectedRegion}
        onRegionChange={handleRegionChange}
      />

      {error ? (
        <p className={styles.message}>{error}</p>
      ) : (
        <>
          <div className={styles.container}>
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)
              : visibleCountries.map((country) => (
                  <CountryCard
                    key={country.name.common}
                    image={country.flags.svg}
                    name={country.name.common}
                    currencies={Object.values(country.currencies || {})[0]?.name}
                    region={country.region}
                    capital={country.capital?.[0]}
                  />
                ))}
          </div>

          {!loading && filteredCountries.length === 0 && (
            <p className={styles.message}>No countries found.</p>
          )}

          {!loading && visible < filteredCountries.length && (
            <div className={styles.buttonGroup}>
              <Button
                onClick={() => setVisible((prev) => prev + 12)}
                content="Load More"
              />
              <Button
                onClick={() => setVisible(filteredCountries.length)}
                content="Show All"
              />
            </div>
          )}
        </>
      )}
    </>
  );
}

export default CountriesGrid;