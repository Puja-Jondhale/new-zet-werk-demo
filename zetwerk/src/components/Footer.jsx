import React from "react";
import "./Footer.css";
import {
  FaXTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">

      {/* TOP BAR */}
      <div className="footer-top">
        <div className="logo">ZETWERK</div>

        <div className="top-right">
          <div className="social">
            <FaXTwitter />
            <FaFacebookF />
            <FaInstagram />
            <FaLinkedinIn />
            <FaYoutube />
          </div>

          <button className="quote-btn">Get a Quote Now →</button>
        </div>
      </div>

      <div className="divider"></div>

      {/* MAIN GRID */}
      <div className="footer-main">

        {/* INDUSTRIES */}
        <div className="col">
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

        {/* PEOPLE */}
        <div className="col">
          <h4>PEOPLE</h4>
          <p>Our Team</p>
          <p>Board & Advisors</p>
          <p>Life at Zetwerk</p>
          <p>Careers</p>
        </div>

        {/* RESOURCES */}
        <div className="col">
          <h4>RESOURCES</h4>
          <p>Press Release</p>
          <p>Media Center</p>
        </div>

        {/* INVESTOR */}
        <div className="col">
          <h4>INVESTOR RELATIONS</h4>
        </div>

        {/* NEWSLETTER */}
        <div className="newsletter">
          <h4>Subscribe To Zetwerk Newsletter</h4>
          <input type="email" placeholder="Your Email Address" />
          <button>Subscribe</button>
        </div>

      </div>

      <div className="divider"></div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 ZETWERK</p>

        <div className="bottom-links">
          <span>CSR POLICY</span>
          <span>DISCLOSURE</span>
        </div>
      </div>

    </footer>
  );
};

export default Footer;