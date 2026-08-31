
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">Afrimarket</Link>
      <div>
        <Link to="/">Home</Link>
        <Link to="/marketplace">Marketplace</Link>
        <Link to="/about">About</Link>
        <Link to="/whats-new">What's New</Link>
        <Link to="/contact">Contact</Link>
        {/* <Link to="/admin/dashboard">Admin</Link>
        <Link to="/docs">API Docs</Link> */}
      </div>
    </nav>
  );
};

export default Navbar;
