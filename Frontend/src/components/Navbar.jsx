import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const active = (p) => (location.pathname === p ? "active" : "");
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="brand-mark">✦</div>
          <span className="brand-text">
            Glamour <span>Studio</span>
          </span>
        </Link>

        <button
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <li>
            <Link to="/" className={active("/")}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/services" className={active("/services")}>
              Services
            </Link>
          </li>
          <li>
            <Link to="/gallery" className={active("/gallery")}>
              Gallery
            </Link>
          </li>
          {user && (
            <>
              <li>
                <Link
                  to="/book-appointment"
                  className={active("/book-appointment")}
                >
                  Book Now
                </Link>
              </li>
              <li>
                <Link to="/my-bookings" className={active("/my-bookings")}>
                  My Bookings
                </Link>
              </li>
            </>
          )}
          {isAdmin && (
            <li>
              <Link to="/admin">Admin ↗</Link>
            </li>
          )}
        </ul>

        <div className="navbar-auth">
          {user ? (
            <>
              <span className="user-greeting">
                Hi, {user.name.split(" ")[0]}
              </span>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Book Now
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
