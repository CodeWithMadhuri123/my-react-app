// src/Netflix/netflix.jsx
import React from 'react';
import Navbar from './Navbar';
import Home from './Home';
import './Netflix.css';

function Netflix() {
  return (
    <div>
      <Navbar />
      <Home />
    </div>
  );
}

export default Netflix;