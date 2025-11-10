import React from 'react';
import { NavLink } from 'react-router-dom'; // <-- 1. Import NavLink

function Header() {
  return (
    <header>
      {/* 2. Use NavLink for the title */}
      <NavLink to="/" className="header-title">
        <h1>Siddhant Shimpley</h1>
      </NavLink>
      <nav>
        {/* 3. Use NavLink for navigation, with a function for the className */}
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Home
        </NavLink>
        <NavLink 
          to="/about" 
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          About
        </NavLink>
        <NavLink 
          to="/experience" 
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Experience
        </NavLink>
        <NavLink 
          to="/contact" 
          className={({ isActive }) => isActive ? 'active' : ''}
        >
          Contact
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;