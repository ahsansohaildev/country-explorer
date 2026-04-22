import styles from "./SkeltonCard.module.css";

function SkeletonCard(){

return(

<div className={styles.card}>

<div className={styles.flag}></div>

<div className={styles.content}>

<div className={styles.title}></div>

<div className={styles.text}></div>
<div className={styles.text}></div>
<div className={styles.text}></div>

</div>

</div>

)

}

export default SkeletonCard