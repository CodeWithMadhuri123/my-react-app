import React, { useState } from 'react';
import validator from 'validator';
import './Netflix.css';
import { Link, useNavigate } from 'react-router-dom';
import banner1 from './assets/banner1.jpg';
import logo from './assets/netflixlogo.png';

function FormValidation() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const[authError, setAuthError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const tempErrors = {};

    if (!validator.isEmail(formData.email)) {
      tempErrors.email = "Please enter a valid email address.";
    }

    if (formData.password.length < 6) {
      tempErrors.password = "Your password must contain between 4 and 60 characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
        if (
            formData.email === 'madhuri@gmail.com' && formData.password === '123456'
        ) {
      alert("✅ Login successful!");
      navigate("/home"); 
    } else {
        setAuthError("Incorrect password You can use a sign-in code, reset your password or try again.")
    }
    }
  };

  return (
    <div className="netflix-login-page" style={{backgroundImage: `url(${banner1})`}}>
        <div className="overlay"></div>
      <div className="netflix-login-box">
        <div className="netflix-logo-top-left">
            <img src={logo} alt="Netflix Logo"/>
        </div>
        <div className="netflix-login-box">
        <h2 className="text-white mb-4">Sign In</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <input
              type="text"
              name="email"
              placeholder="Email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="text-danger">{errors.email}</p>}
          </div>

          <div className="form-group mb-3">
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && <p className="text-danger">{errors.password}</p>}
          </div>
          {authError && <p className="text-danger">{authError}</p>}
          <button type="submit" className="btn btn-danger w-100">Sign In</button>
        </form>
        </div>

        <p className="mt-3 text-white">
          <p className="mt-4 text-white text-center">
            New to Netflix? {""}
            <Link to="/Signup" className="hover-underline text-white">
            Sign up now
            </Link>
          </p>
        </p>
      </div>
    </div>
  );
}

export default FormValidation;