import { Link } from "react-router-dom";
import styles from "./Footer.module.scss";

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <h2 className={styles.footer__heading}>Footer DefaultLayout</h2>
                <div className={styles.link}>
                    <Link to={"/contact"}>Contact</Link>
                    <Link to={"/privacy"}>Privacy</Link>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
