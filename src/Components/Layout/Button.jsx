import styles from "./Button.module.css"

function Button({onClick,content}){

return(

<button className={styles.button} onClick={onClick}>
{content}
</button>

)

}

export default Button