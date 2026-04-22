import styles from "./RegionFilter.module.css";

function RegionFilter({ value, onChange }) {
  return (
    <div className={styles.filterBox}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Filter by region"
      >
        <option value="">Filter by Region</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
    </div>
  );
}

export default RegionFilter;