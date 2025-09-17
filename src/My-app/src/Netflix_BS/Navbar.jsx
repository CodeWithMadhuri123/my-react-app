import React from 'react';
import './Netflix.css';
import netflixlogo from './assets/netflixlogo.png'; 
import profile from './assets/profile.jpg'; 
import { FaSearch, FaBell } from 'react-icons/fa';

function Navbar() {
  return (
    <nav className="netflix-navbar">
      <div className="left-nav">
        <img src={netflixlogo} alt="Netflix" className="logo" />
        <ul className="nav-links">
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>

      <div className="right-nav">
        <FaSearch className="nav-icon" />
        <FaBell className="nav-icon" />
        <img src={profile} alt="Profile" className="profile-pic" />
      </div>
    </nav>
  );
}

export default Navbar;
