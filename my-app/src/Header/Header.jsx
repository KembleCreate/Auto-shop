import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <div>
      <nav className="navbar">
        <div className="logo">logo</div>
        <ul className="navlinks">
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li>Contact us</li>
        </ul>
      </nav>
    </div>
  );
}

export default Header
