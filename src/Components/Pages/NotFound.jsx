import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";
import { Globe, House, ArrowLeft, SearchX } from "lucide-react";

function NotFound() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.blurOne}></div>
      <div className={styles.blurTwo}></div>

      <div className={styles.card}>
        <div className={styles.topBadge}>
          <SearchX size={34} />
        </div>

        <p className={styles.tag}>Oops! Page not found</p>

        <h1 className={styles.code}>404</h1>

        <h2 className={styles.title}>Looks like this page got lost.</h2>

        <p className={styles.text}>
          The page you are trying to visit does not exist, may have been moved,
          or the route might be incorrect.
        </p>

        <div className={styles.actions}>
          <Link to="/" className={styles.primaryBtn}>
            <House size={18} />
            <span>Back to Home</span>
          </Link>

          <Link to="/about" className={styles.secondaryBtn}>
            <ArrowLeft size={18} />
            <span>Go to About</span>
          </Link>
        </div>

        <div className={styles.bottomNote}>
          <Globe size={16} />
          <span>CountryExplorer</span>
        </div>
      </div>
    </section>
  );
}

export default NotFound;