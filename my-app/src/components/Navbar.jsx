import React from "react";
import { Link, NavLink } from "react-router-dom";
import "../css/Navbar.css"; // optional for styling
import LoginPage from "../pages/LoginPage";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">  
        <Link to="/">🏎️ F1 Stats</Link>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink to="/" end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        <li>
          <NavLink to="/driver">Drivers</NavLink>
        </li>
        <li>
          <NavLink to="/constructor">Constructors</NavLink>
        </li>
        {/* <li>
          <NavLink to="/login">Login</NavLink>
        </li> */}
      </ul>
    </nav>
  );
};

export default Navbar;
