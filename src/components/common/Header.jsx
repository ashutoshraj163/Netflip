  import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="navbar">
      <div className="navbar__brand">
        <Link to="/">
          <img
            src="https://logos-world.net/wp-content/uploads/2020/04/Netflix-Logo.png"
            alt="Netflix"
            className="brand__logo"
            loading="lazy"
          />
        </Link>
      </div>

      <nav className="navbar__nav__items">
        <div className="dropdown__container">
          <select className="language__drop__down" defaultValue="en" aria-label="Select Language">
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>

        <Link to="/login" className="signin__button" aria-label="Sign In">
          Sign In
        </Link>
      </nav>
    </header>
  );
};

export default Header;