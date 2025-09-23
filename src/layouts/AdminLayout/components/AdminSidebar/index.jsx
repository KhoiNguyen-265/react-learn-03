import { Link } from "react-router-dom";

import styles from "./AdminSidebar.module.scss";

function AdminSidebar() {
    return (
        <div className={styles.sidebar}>
            <Link className={styles.sidebar__link} to={"/admin"}>
                Dashboard
            </Link>
            <Link className={styles.sidebar__link} to={"/admin/users"}>
                Users
            </Link>
            <Link className={styles.sidebar__link} to={"/admin/settings"}>
                Cài đặt
            </Link>
        </div>
    );
}

export default AdminSidebar;
