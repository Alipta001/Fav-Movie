import React from 'react'
import { useState } from 'react';
import { Link } from "react-router-dom";
import styles from "./movie.module.css";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Navbar() {
    const [menuActive, setMenuActive] = useState(false);
  return (
    <nav className={`navbar ${styles.navbar}`}>
          <div className="container-fluid d-flex justify-content-between align-items-center">
            {/* Left navigation links */}
            <div
              id="nav-links"
              className={`d-flex ${styles.navLinks} ${
                menuActive ? styles.active : ""
              }`}
            >
              <Link className="nav-link" to="/">
                Home
              </Link>
              <Link className="nav-link" href="#">
                Search
              </Link>
              <Link className="nav-link" to="/favourites">
                Watchlist
              </Link>
            </div>

            {/* Right login button */}
            <div className={styles.right}>
              <Link className={`nav-link ${styles.login}`} to="#">
                Login
              </Link>
            </div>

            {/* Hamburger */}
            <button
              className={styles.toggleButton}
              onClick={() => setMenuActive(!menuActive)}
            >
              ☰
            </button>
          </div>
        </nav>
  )
}
