import { Link } from "react-router-dom"
import styles from './navbar.module.css'
import logo from '../Images/logo.jpg'

export function NavBar() {
    return (
        <nav className={styles.navbar}>
            <Link to="/" className={styles.link}>Home</Link>
            <Link to="/about" className={styles.link}>About</Link>
            <Link to="/otro" className={styles.link}>Otro</Link>
            <input className={styles.search} type="text" placeholder="Buscar..." /> 
            <img src={logo} alt="Logo" className={styles.logo} />
        </nav>
    )
}