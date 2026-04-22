import styles from "./CountryPageSkeleton.module.css";

function CountryPageSkeleton() {
  return (
    <div className={styles.container}>
      
      {/* HERO SECTION */}
      <section className={styles.hero}>

        <div className={styles.flag}></div>

        <div className={styles.heroInfo}>
          <div className={styles.title}></div>
          <div className={styles.subtitle}></div>

          <div className={styles.tags}>
            <span></span>
            <span></span>
          </div>
        </div>

      </section>


      {/* INFO CARDS */}
      <section className={styles.grid}>

        {Array(8).fill().map((_,i)=>(
          <div key={i} className={styles.card}></div>
        ))}

      </section>


      {/* MAP SECTION */}
      <section className={styles.maps}>

        <div className={styles.mapTitle}></div>

        <div className={styles.mapButtons}>
          <div></div>
          <div></div>
        </div>

      </section>


      {/* BORDERS */}
      <section className={styles.borders}>

        <div className={styles.borderTitle}></div>

        <div className={styles.borderList}>
          {Array(5).fill().map((_,i)=>(
            <span key={i}></span>
          ))}
        </div>

      </section>

    </div>
  );
}

export default CountryPageSkeleton;