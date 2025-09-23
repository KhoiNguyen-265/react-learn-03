import Header from "../components/Header";
import AuthSidebar from "./components/AuthSidebar";

import styles from "./AuthLayout.module.scss";
import { Outlet } from "react-router-dom";

function AuthLayout() {
    return (
        <>
            <Header />
            <div className={styles.container}>
                <AuthSidebar />
                <Outlet />
            </div>
        </>
    );
}

export default AuthLayout;
