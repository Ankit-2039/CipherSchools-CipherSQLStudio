import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.scss';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <Link to="/">
          <span className="navbar__logo">Cipher</span>
          <span className="navbar__logo--highlight">SQL</span>
          <span className="navbar__logo">Studio</span>
        </Link>
      </div>
      <div className="navbar__links">
        <Link to="/" className="navbar__link">Assignments</Link>
      </div>
    </nav>
  );
}

export default Navbar;