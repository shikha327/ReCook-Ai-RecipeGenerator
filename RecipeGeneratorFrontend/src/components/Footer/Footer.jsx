import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="site-footer">
            <div className="site-footer-inner">
                <p className="footer-logo">
                    Re<span className="navbar-logo-accent">Cook</span>
                </p>
                <p className="footer-tagline">Turning your ingredients into your next favorite meal.</p>
                <div className="footer-links">
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/signup">Sign Up</Link>
                </div>
                <p className="footer-copy">&copy; {new Date().getFullYear()} ReCook. Built for learning purposes.</p>
            </div>
        </footer>
    );
}

export default Footer;
