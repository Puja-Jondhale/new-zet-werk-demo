import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">

      {/* TOP */}
      <div className="footer-top">

        <div className="logo-section">
          <h1>ZETWERK</h1>
        </div>

        <div className="right-top">
          <div className="social-icons">
            <FaXTwitter />
            <FaFacebookF />
            <FaInstagram />
            <FaLinkedinIn />
            <FaYoutube />
          </div>

          <button className="quote-btn">
            Get a Quote Now →
          </button>
        </div>

      </div>

      {/* GRID */}
      <div className="footer-grid">

        <div>
          <h4>INDUSTRIES</h4>
          <p>Electronics</p>
          <p>Aerospace and Defence</p>
          <p>Energy transition</p>
          <p>Capital Goods</p>
          <p>Product and technology</p>
          <p>Commodities</p>
          <p>Precision Manufacturing</p>
          <p>Capabilities</p>
        </div>

        <div>
          <h4>PEOPLE</h4>
          <p>Our Team</p>
          <p>Board & Advisors</p>
          <p>Life at Zetwerk</p>
          <p>Careers</p>
        </div>

        <div>
          <h4>RESOURCES</h4>
          <p>Press Release</p>
          <p>Media Center</p>
        </div>

        <div>
          <h4>INVESTOR RELATIONS</h4>
        </div>

        <div className="newsletter">
          <h4>Subscribe To Zetwerk Newsletter</h4>

          <input type="email" placeholder="Your Email Address" />

          <button className="subscribe-btn">
            Subscribe
          </button>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 ZETWERK</p>

        <div className="links">
          <span>CSR POLICY</span>
          <span>DISCLOSURE</span>
        </div>
      </div>

    </footer>
  );
};

export default Footer;