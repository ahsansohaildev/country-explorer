import { useTranslation } from "react-i18next";
import styles from "./LanguageSwitcher.module.css";

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const handleChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <select
      className={styles.select}
      value={i18n.language}
      onChange={handleChange}
    >
      <option value="en">English</option>
      <option value="ur">اردو</option>
      <option value="ar">العربية</option>
      <option value="fr">Français</option>
    </select>
  );
}

export default LanguageSwitcher;