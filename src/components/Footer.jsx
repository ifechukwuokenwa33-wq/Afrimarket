import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand-column">
          <Link to="/" className="footer-brand">Afrimarket<span>.</span></Link>
          <p>Local goods. Real people. Better finds.</p>
          <a className="footer-email" href="mailto:hello@afrimarket.local">hello@afrimarket.local</a>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          <nav className="footer-links" aria-label="Explore Afrimarket">
            <Link to="/marketplace">Marketplace</Link>
            <Link to="/about">About us</Link>
            <Link to="/whats-new">What's new</Link>
          </nav>
        </div>
        <div className="footer-column">
          <h2>Connect</h2>
          <nav className="footer-links" aria-label="Connect with Afrimarket">
            <Link to="/contact">Contact us</Link>
            <Link to="/admin/dashboard">Sell on Afrimarket</Link>
            <Link to="/docs">API docs</Link>
          </nav>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Afrimarket</span>
        <span>Made for local commerce</span>
        <span>Privacy · Terms</span>
      </div>
    </footer>
  );
};

export default Footer;
