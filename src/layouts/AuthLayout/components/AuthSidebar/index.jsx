import { Link } from "react-router-dom";
import styles from "./AuthSidebar.module.scss";

function AuthSidebar() {
    return (
        <div className={styles.sidebar}>
            <Link to="/login">Đăng nhập</Link>
            <Link to="/register">Đăng ký</Link>
            <Link to="/forget-password">Quên mật khẩu</Link>
        </div>
    );
}

export default AuthSidebar;
