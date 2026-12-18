import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="nav-brand">
          <span>🃏</span>
          <span>Anime PhotoCards</span>
        </NavLink>

        <nav className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>
          <NavLink
            to="/dragon-ball"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Dragon Ball
          </NavLink>
          <NavLink
            to="/naruto"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Naruto
          </NavLink>
          <NavLink
            to="/one-piece"
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            One Piece
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
