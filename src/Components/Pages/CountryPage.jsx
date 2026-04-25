import { useParams, Link, useNavigate } from "react-router-dom";
import styles from "./CountryPage.module.css";
import useDocumentMeta from "../../hooks/useDocumentMeta";
import {
  MapPin,
  Users,
  Globe,
  Clock,
  Coins,
  Languages,
  Car,
  Map,
  ArrowLeft,
} from "lucide-react";
import { useEffect, useState } from "react";
import CountryPageSkeleton from "./CountryPageSkeleton";

export default function CountryPage() {
  const params = useParams();
  const navigate = useNavigate();

  const countryName = decodeURIComponent(params.countryname || "");

  const [country, setCountry] = useState(null);
  const [borderCountries, setBorderCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useDocumentMeta(
    country?.name?.common
      ? `${country.name.common} | World Countries Explorer`
      : "Country Details | World Countries Explorer",
    country?.name?.common
      ? `Explore detailed information about ${country.name.common}, including capital, population, region, currency, languages, maps, and bordering countries.`
      : "Explore detailed country information including capital, population, region, currency, languages, maps, and bordering countries."
  );

  useEffect(() => {
    async function fetchCountry() {
      try {
        setLoading(true);
        setBorderCountries([]);

        const res = await fetch(
          `https://restcountries.com/v3.1/name/${encodeURIComponent(
            countryName
          )}`
        );

        if (!res.ok) {
          throw new Error("Country not found");
        }

        const data = await res.json();
        const countryData = data[0];

        setCountry(countryData);

        if (countryData?.borders?.length > 0) {
          const borderRes = await fetch(
            `https://restcountries.com/v3.1/alpha?codes=${countryData.borders.join(
              ","
            )}`
          );

          const borderData = await borderRes.json();
          setBorderCountries(borderData);
        }
      } catch (error) {
        console.error("Error fetching country:", error);
        setCountry(null);
        setBorderCountries([]);
      } finally {
        setLoading(false);
      }
    }

    fetchCountry();
  }, [countryName]);

  if (loading) {
    return <CountryPageSkeleton />;
  }

  if (!country) {
    return (
      <div className={styles.container}>
        <button
          type="button"
          className={styles.backBtn}
          onClick={() => navigate(-1)}
        >
          <ArrowLeft size={18} />
          <span>Back</span>
        </button>

        <h2>Country not found</h2>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={styles.backBtn}
        onClick={() => navigate(-1)}
      >
        <ArrowLeft size={18} />
        <span>Back</span>
      </button>

      <section className={styles.hero}>
        <img
          src={country?.flags?.svg}
          alt={country?.name?.common}
          className={styles.flag}
        />

        <div className={styles.heroInfo}>
          <h1>{country?.name?.common}</h1>
          <p>{country?.name?.official}</p>

          <div className={styles.tags}>
            <span>{country?.region}</span>
            <span>{country?.subregion || "N/A"}</span>
          </div>
        </div>
      </section>

      <section className={styles.grid}>
        <div className={styles.card}>
          <MapPin size={20} />
          <div>
            <h4>Capital</h4>
            <p>{country?.capital?.[0] || "N/A"}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Users size={20} />
          <div>
            <h4>Population</h4>
            <p>{country?.population?.toLocaleString() || "N/A"}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Globe size={20} />
          <div>
            <h4>Region</h4>
            <p>{country?.region || "N/A"}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Clock size={20} />
          <div>
            <h4>Timezone</h4>
            <p>{country?.timezones?.[0] || "N/A"}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Coins size={20} />
          <div>
            <h4>Currency</h4>
            <p>{Object.values(country?.currencies || {})[0]?.name || "N/A"}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Languages size={20} />
          <div>
            <h4>Languages</h4>
            <p>{Object.values(country?.languages || {}).join(", ") || "N/A"}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Car size={20} />
          <div>
            <h4>Driving Side</h4>
            <p>{country?.car?.side || "N/A"}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Globe size={20} />
          <div>
            <h4>Area</h4>
            <p>{country?.area ? `${country.area.toLocaleString()} km²` : "N/A"}</p>
          </div>
        </div>
      </section>

      <section className={styles.maps}>
        <h2>
          <Map size={20} />
          Maps
        </h2>

        <div className={styles.mapButtons}>
          <a href={country?.maps?.googleMaps} target="_blank" rel="noreferrer">
            Google Maps
          </a>

          <a
            href={country?.maps?.openStreetMaps}
            target="_blank"
            rel="noreferrer"
          >
            OpenStreetMap
          </a>
        </div>
      </section>

      <section className={styles.borders}>
        <h2>Border Countries</h2>

        <div className={styles.borderList}>
          {borderCountries.length > 0 ? (
            borderCountries.map((border) => (
              <Link
                key={border.cca3}
                to={`/country/${encodeURIComponent(border.name.common)}`}
                className={styles.borderBtn}
              >
                {border.name.common}
              </Link>
            ))
          ) : (
            <p>No bordering countries</p>
          )}
        </div>
      </section>
    </div>
  );
}