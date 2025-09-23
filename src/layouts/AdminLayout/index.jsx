import AdminHeader from "./components/AdminHeader";
import AdminSidebar from "./components/AdminSidebar";
import AdminFooter from "./components/AdminFooter";

import styles from "./AdminLayout.module.scss";
import { Outlet } from "react-router-dom";

function AdminLayout() {
    return (
        <>
            <AdminHeader />
            <div className={styles.container}>
                <AdminSidebar />
                <Outlet />
            </div>
            <AdminFooter />
        </>
    );
}

export default AdminLayout;
