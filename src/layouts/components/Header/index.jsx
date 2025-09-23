import Navigation from "../../../components/Navigation";
import styles from "./Header.module.scss";

function Header() {
    return (
        <header className={styles.header}>
            <Navigation />
        </header>
    );
}

export default Header;
