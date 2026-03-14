import React from 'react';
import './Navbar.css';
import logo from '../assets/logo.png';
import {Link} from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo-box">
        <img src={logo} alt=""></img>

      </div>
      <ul className="navbar-links">
        <Link to="/">Home</Link>
      <Link to="/products">Products</Link>
      <Link to="/photos">Photos</Link>
      <Link to="/contact">Contact Us</Link>
      </ul>
    </nav>


  );
};

   <div className="body-content">
    <h1>Welcome To RK Enterprises</h1>

   </div>

export default Navbar;