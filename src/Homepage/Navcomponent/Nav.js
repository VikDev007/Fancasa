import React, { useContext, useState } from "react";
import "./Nav.css";
import "@fontsource/faster-one"; 
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../AuthContext/AuthProvider";
import { FaBars, FaTimes } from "react-icons/fa"; 

const Nav = () => {
  const { loggedIn, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false); // close menu on logout
  };

  return (
    <nav className="nav">
      <h1 className="nav-logo">
        <Link className="Homelink" to="/">Fancasa</Link>
      </h1>

      {/* 🔍 Search bar hidden on mobile */}
      <div className="nav-search">
        <input 
          type="text" 
          placeholder="Search..." 
          className="search-input"
        />
      </div>

      {/* Hamburger icon for mobile */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </div>

      {/* Links */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><Link to="/news" onClick={() => setMenuOpen(false)}>News</Link></li>
                <li><Link to="/matches/:id" onClick={() => setMenuOpen(false)}>Fixture</Link></li>
                <li><Link to="/stats" onClick={() => setMenuOpen(false)}>Stats</Link></li>
        <li><Link to="/fanzone" onClick={() => setMenuOpen(false)}>Fanzone</Link></li>
        <li><Link to="/events" onClick={() => setMenuOpen(false)}>Events</Link></li>
       <li><Link to="/podcasts" onClick={() => setMenuOpen(false)}>Podcast</Link></li>
        {loggedIn ? (
          <li>
            <button className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </li>
        ) : (
          <li><Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link></li>
        )}
      </ul>
    </nav>
  );
};

export default Nav;
