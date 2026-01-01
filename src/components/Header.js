import './Header.css';
import styles from './Header.module.css'
function Header(){
    const myStyle =
            {
            color:"bisque",
            background:"blueviolet",
            padding:"10px",
            fontFamily:"Sans-Serif"
            }
    return(
        <>
            <h1 style={myStyle}>Header in CSS styling</h1>
            <p className={styles.bigBlue}>Add a little css styling</p>
        </>
    );
}
export default Header;