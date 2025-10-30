import React from "react";
import { NavLink } from "react-router-dom";


const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Breezy Clothing</div>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" activeclassname="active" end>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" activeclassname="active">
            Products
          </NavLink>
        </li>
        <li>
          <NavLink to="/aboutus" activeclassname="active">
            About Us
          </NavLink>
        </li>
        <li>
          <NavLink to="/login" activeclassname="active">
            Login
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;




