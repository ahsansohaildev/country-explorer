
import { Link } from "react-router-dom";
import styles from "./CountryCard.module.css";

function CountryCard({ image,name,currencies,region,capital }) {



  return (
   
    <Link to={`/country/${name}`} className={styles.card}>

      <div className={styles.flagWrapper}>
        <img loading="lazy"
          src={image}
          alt={name + "iamge"}
          className={styles.flag}
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.name}>{name}</h3>
        <p><strong>Currency:</strong> {currencies}</p>

        <p><strong>Region:</strong> {region}</p>

        <p><strong>Capital:</strong> {capital}</p>
      </div>

    </Link>
  );
}

export default CountryCard