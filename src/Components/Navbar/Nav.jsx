import { Link, useLocation } from "react-router-dom";
import "./nav.css";

function Nav({ isDark, labels }) {
    const location = useLocation()

    const navItems = [
        { to: "/", label: labels?.search || "Search" },
        { to: "/settings", label: labels?.settings || "Settings" },
        { to: "/favorites", label: labels?.favorites || "Favorites" },
    ]

    return (
        <div className={`bottom-nav ${isDark ? "dark" : ""}`}>
            {navItems.map((item) => (
                <Link key={item.to} to={item.to} className={location.pathname === item.to ? "active" : ""} >{item.label}
                </Link>
            ))}
        </div>
    )
}

export default Nav;
