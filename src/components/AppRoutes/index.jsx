import { HashRouter, Routes, Route } from "react-router-dom";

// Components
import Navigation from "../Navigation";

// pages
import About from "../../pages/About";
import Contact from "../../pages/Contact";
import Dashboard from "../../pages/Dashboard";
import Home from "../../pages/Home";
import Login from "../../pages/Login";
import NotFound from "../../pages/NotFound";
import PostDetail from "../../pages/PostDetail";
import Posts from "../../pages/Posts";
import Privacy from "../../pages/Privacy";
import Register from "../../pages/Register";
import Settings from "../../pages/Settings";
import Users from "../../pages/Users";
import DefaultLayout from "../../layouts/DefaultLayout";
import AuthLayout from "../../layouts/AuthLayout";
import AdminLayout from "../../layouts/AdminLayout";
import ScrollToTop from "../ScrollToTop";

function AppRoutes() {
    return (
        <HashRouter>
            <ScrollToTop />
            <Routes>
                {/* Default Layout */}
                <Route element={<DefaultLayout />}>
                    <Route index element={<Home />} />=
                    <Route path="/about" element={<About />} />
                    <Route path="/posts" element={<Posts />} />
                    <Route path="/posts/:id" element={<PostDetail />} />
                    <Route path="/privacy" element={<Privacy />} />
                    <Route path="/contact" element={<Contact />} />
                </Route>

                {/* Auth Layout */}
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>

                {/* Admin Layout */}
                <Route element={<AdminLayout />}>
                    <Route path="/admin" element={<Dashboard />} />
                    <Route path="/admin/users" element={<Users />} />
                    <Route path="/admin/settings" element={<Settings />} />
                </Route>

                {/* No Layout */}
                <Route path="*" element={<NotFound />} />
            </Routes>
        </HashRouter>
    );
}

export default AppRoutes;
