import { useState } from "react";
import { useTranslation } from "react-i18next";
import styles from "./Header.module.css";
import { Globe, Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { NavLink, Link } from "react-router-dom";
import LanguageSwitcher from "../LanguageSwitcher";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <Globe size={22} />
          <span>{t("appTitle")}</span>
        </Link>

        <div className={styles.rightSide}>
          <nav className={styles.nav}>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? styles.active : styles.link
              }
            >
              {t("home")}
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive ? styles.active : styles.link
              }
            >
              {t("about")}
            </NavLink>
          </nav>

          <div className={styles.desktopSwitcher}>
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            title={`Switch to ${isDark ? "light" : "dark"} mode`}
            aria-pressed={isDark}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={26} />
        </button>
      </div>

      <div
        className={`${styles.sidebar} ${menuOpen ? styles.sidebarOpen : ""}`}
      >
        <div className={styles.sidebarHeader}>
          <span>{t("menu")}</span>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          {t("home")}
        </NavLink>

        <NavLink to="/about" onClick={() => setMenuOpen(false)}>
          {t("about")}
        </NavLink>

        <div className={styles.mobileSwitcher}>
          <LanguageSwitcher />
        </div>

        <button
          type="button"
          className={styles.mobileThemeToggle}
          onClick={toggleTheme}
          aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          aria-pressed={isDark}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
          <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
        </button>
      </div>

      {menuOpen && (
        <div
          className={styles.overlay}
          onClick={() => setMenuOpen(false)}
        ></div>
      )}
    </header>
  );
}

export default Header;