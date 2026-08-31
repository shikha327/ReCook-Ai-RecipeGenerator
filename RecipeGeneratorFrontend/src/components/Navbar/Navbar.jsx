import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import "./Navbar.css";

function Navbar() {
    const { isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        navigate("/signin");
    };

    const linkClass = ({ isActive }) => "nav-link" + (isActive ? " nav-link-active" : "");

    return (
        <header className="navbar-main">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    Re<span className="navbar-logo-accent">Cook</span>
                </Link>

                <nav className="navbar-links">
                    <NavLink to="/" className={linkClass} end>
                        Home
                    </NavLink>
                    <NavLink to="/about" className={linkClass}>
                        About
                    </NavLink>

                    {isAuthenticated ? (
                        <>
                            <NavLink to="/saved-recipes" className={linkClass}>
                                My Recipes
                            </NavLink>
                            <NavLink to="/profile" className={linkClass}>
                                Profile
                            </NavLink>
                            <Link to="/detect-ingredients" className="btn-primary navbar-cta">
                                Generate Recipe
                            </Link>
                            <button type="button" className="nav-link nav-link-button" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/signin" className={linkClass}>
                                Sign In
                            </NavLink>
                            <Link to="/signup" className="btn-primary navbar-cta">
                                Sign Up
                            </Link>
                        </>
                    )}
                </nav>

                <button
                    type="button"
                    className="navbar-toggle"
                    aria-label="Toggle menu"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span className="navbar-toggle-bar" />
                    <span className="navbar-toggle-bar" />
                    <span className="navbar-toggle-bar" />
                </button>
            </div>

            {menuOpen && (
                <div className="navbar-mobile-menu">
                    <Link to="/" className="mobile-link" onClick={() => setMenuOpen(false)}>
                        Home
                    </Link>
                    <Link to="/about" className="mobile-link" onClick={() => setMenuOpen(false)}>
                        About
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <Link to="/detect-ingredients" className="mobile-link" onClick={() => setMenuOpen(false)}>
                                Generate Recipe
                            </Link>
                            <Link to="/saved-recipes" className="mobile-link" onClick={() => setMenuOpen(false)}>
                                My Recipes
                            </Link>
                            <Link to="/profile" className="mobile-link" onClick={() => setMenuOpen(false)}>
                                Profile
                            </Link>
                            <button type="button" className="mobile-link mobile-link-button" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/signin" className="mobile-link" onClick={() => setMenuOpen(false)}>
                                Sign In
                            </Link>
                            <Link to="/signup" className="mobile-link" onClick={() => setMenuOpen(false)}>
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>
            )}
        </header>
    );
}

export default Navbar;
