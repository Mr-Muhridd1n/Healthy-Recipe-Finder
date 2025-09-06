import React from "react";
import { Link, NavLink } from "react-router-dom";

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div>
        <Link to="/">
          <img src="./assets/images/logo.svg" alt="Logo" />
        </Link>
      </div>
      <ul className="navbar__list">
        <li className="navbar__list-item">
          <NavLink to="/">Home</NavLink>
        </li>
        <li className="navbar__list-item">
          <NavLink to="/about">About</NavLink>
        </li>
        <li className="navbar__list-item">
          <NavLink to="/recipes">Recipes</NavLink>
        </li>
      </ul>
      <Link to="/recipes" className="navbar__recipes btn">
        Browse recipes
      </Link>
    </nav>
  );
};
