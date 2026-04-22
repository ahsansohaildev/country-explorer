import RegionFilter from "./RegionFilter";
import SearchBar from "./SearchBar";
import styles from "./Topbar.module.css";

function TopBar({
  searchValue,
  onSearchChange,
  selectedRegion,
  onRegionChange,
}) {
  return (
    <div className={styles.topbar}>
      <SearchBar value={searchValue} onChange={onSearchChange} />
      <RegionFilter value={selectedRegion} onChange={onRegionChange} />
    </div>
  );
}

export default TopBar;