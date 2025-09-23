import { NavLink } from "react-router-dom";
import styles from "./Navigation.module.scss";

const navItems = [
    { to: "/", title: "Home" },
    { to: "/about", title: "About" },
    { to: "/posts", title: "Posts" },
    { to: "/contact", title: "Contact" },
    { to: "/about", title: "About" },
    { to: "/privacy", title: "Privacy" },
    { to: "/login", title: "Login" },
    { to: "/register", title: "Register" },
];

function Navigation() {
    return (
        <div className={styles.container}>
            <nav className={styles.navbar}>
                <ul className={styles.navbar__list}>
                    {navItems.map((item, index) => (
                        <li key={index} className={styles.navbar__item}>
                            <NavLink
                                to={item.to}
                                className={({ isActive }) =>
                                    `${styles.navbar__link} ${
                                        isActive ? styles.active : ""
                                    }`
                                }
                            >
                                {item.title}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}

export default Navigation;
