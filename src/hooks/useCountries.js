import { useEffect, useState } from "react";

function useCountries() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCountries() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags,region",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch countries");
        }

        const data = await response.json();
        setCountries(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Something went wrong while loading countries.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchCountries();

    return () => controller.abort();
  }, []);

  return { countries, loading, error };
}

export default useCountries;