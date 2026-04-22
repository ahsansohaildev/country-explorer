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
  useDocumentMeta(
    Country?.name?.common
      ? `${Country.name.common} | World Countries Explorer`
      : "Country Details | World Countries Explorer",
    Country?.name?.common
      ? `Explore detailed information about ${Country.name.common}, including capital, population, region, currency, languages, maps, and bordering countries.`
      : "Explore detailed country information including capital, population, region, currency, languages, maps, and bordering countries."
  );
  const params = useParams();
  const navigate = useNavigate();

  const [Country, setCountry] = useState(null);
  const [borderCountries, setBorderCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCountry() {
      try {
        const res = await fetch(
          `https://restcountries.com/v3.1/name/${params.countryname}`
        );

        const data = await res.json();
        const countryData = data[0];

        setCountry(countryData);

        if (countryData.borders) {
          const borderRes = await fetch(
            `https://restcountries.com/v3.1/alpha?codes=${countryData.borders.join(
              ","
            )}`
          );

          const borderData = await borderRes.json();
          setBorderCountries(borderData);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching country:", error);
        setLoading(false);
      }
    }

    fetchCountry();
  }, [params.countryname]);

  if (loading) {
    return <CountryPageSkeleton />;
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

      {/* HERO SECTION */}
      <section className={styles.hero}>
        <img
          src={Country?.flags?.svg}
          alt={Country?.name?.common}
          className={styles.flag}
        />

        <div className={styles.heroInfo}>
          <h1>{Country?.name?.common}</h1>
          <p>{Country?.name?.official}</p>

          <div className={styles.tags}>
            <span>{Country?.region}</span>
            <span>{Country?.subregion}</span>
          </div>
        </div>
      </section>

      {/* COUNTRY INFO CARDS */}
      <section className={styles.grid}>
        <div className={styles.card}>
          <MapPin size={20} />
          <div>
            <h4>Capital</h4>
            <p>{Country?.capital?.[0]}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Users size={20} />
          <div>
            <h4>Population</h4>
            <p>{Country?.population}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Globe size={20} />
          <div>
            <h4>Region</h4>
            <p>{Country?.region}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Clock size={20} />
          <div>
            <h4>Timezone</h4>
            <p>{Country?.timezones?.[0]}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Coins size={20} />
          <div>
            <h4>Currency</h4>
            <p>{Object.values(Country?.currencies || {})[0]?.name}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Languages size={20} />
          <div>
            <h4>Languages</h4>
            <p>{Object.values(Country?.languages || {})[0]}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Car size={20} />
          <div>
            <h4>Driving Side</h4>
            <p>{Country?.car?.side}</p>
          </div>
        </div>

        <div className={styles.card}>
          <Globe size={20} />
          <div>
            <h4>Area</h4>
            <p>{Country?.area} km²</p>
          </div>
        </div>
      </section>

      {/* MAP LINKS */}
      <section className={styles.maps}>
        <h2>
          <Map size={20} />
          Maps
        </h2>

        <div className={styles.mapButtons}>
          <a href={Country?.maps?.googleMaps} target="_blank" rel="noreferrer">
            Google Maps
          </a>

          <a
            href={Country?.maps?.openStreetMaps}
            target="_blank"
            rel="noreferrer"
          >
            OpenStreetMap
          </a>
        </div>
      </section>

      {/* BORDER COUNTRIES */}
      <section className={styles.borders}>
        <h2>Border Countries</h2>

        <div className={styles.borderList}>
          {borderCountries.length > 0 ? (
            borderCountries.map((border) => (
              <Link
                key={border.cca3}
                to={`/country/${border.name.common}`}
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