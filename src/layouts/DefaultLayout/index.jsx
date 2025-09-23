import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "./components/Footer";

// import styles from "./DefaultLayout.module.scss";

function DefaultLayout() {
    return (
        <>
            <Header />
            <div className="container">
                <Outlet />
            </div>
            <Footer />
        </>
    );
}

export default DefaultLayout;
