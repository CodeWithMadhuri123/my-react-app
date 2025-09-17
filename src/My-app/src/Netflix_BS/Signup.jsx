import React from 'react';
import './Netflix.css';
import logo from './assets/netflixlogo.png';
import banner from './assets/banner1.jpg';
import { Link } from 'react-router-dom';

function Signup() {
  return (
    <div
      className="netflix-signup-page"
      style={{
        backgroundImage: `url(${banner})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        position: 'relative',
      }}
    >
      <div className="overlay"></div>

      
      <div className="netflix-logo-top-left">
        <img src={logo} alt="Netflix Logo" />
      </div>

      <div className="netflix-signup-box">
        <h2 className="text-white mb-4">Create Your Account</h2>
        <form>
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />
          <button type="submit">Sign Up</button>
        </form>
        <p className="mt-4 text-white text-center">
          Already have an account?{' '}
          <Link to="/" className="hover-underline text-white">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;