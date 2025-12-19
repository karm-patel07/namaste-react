import React from "react";
import "./Navbar.css";
import { LOGO_URL } from "../utils/constant";
const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={LOGO_URL} alt="Logo" />
        <span>MyApp</span>
      </div>

      <ul className="navbar-links">
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
