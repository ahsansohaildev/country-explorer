import styles from "./SearchBar.module.css";
import { Search } from "lucide-react";

function SearchBar({ value, onChange }) {
  return (
    <div className={styles.searchBox}>
      <Search size={18} className={styles.icon} />
      <input
        type="search"
        placeholder="Search for a country..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search for a country"
      />
    </div>
  );
}

export default SearchBar;