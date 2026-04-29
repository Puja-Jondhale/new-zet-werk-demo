import React, { useState } from "react";
import "./Header.css";

const Header = () => {
  const [dropdown, setDropdown] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">

      <div className="nav-container">

        {/* LOGO */}
        <div className="logo">
          <img src="/logo1.webp" alt="logo" />
        </div>

        {/* NAVBAR */}
        <nav className="nav">
          <ul>

            <li
              onMouseEnter={() => setDropdown("industries")}
              onMouseLeave={() => setDropdown(null)}
            >
              INDUSTRIES <span className="arrow">▾</span>

              
            </li>

            <li
              onMouseEnter={() => setDropdown("people")}
              onMouseLeave={() => setDropdown(null)}
            >
              PEOPLE <span className="arrow">▾</span>

              
            </li>

            <li
              onMouseEnter={() => setDropdown("resources")}
              onMouseLeave={() => setDropdown(null)}
            >
              RESOURCES <span className="arrow">▾</span>

              
            </li>

            <li>INVESTOR RELATIONS</li>

          </ul>
        </nav>

        {/* BUTTON */}
        <button className="cta-btn">
          Get a Quote Now →
        </button>

        {/* MOBILE MENU ICON */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>

      <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>

      {/* CLOSE ICON */}
      <div className="close-btn" onClick={() => setMenuOpen(false)}>✕</div>

      {/* MENU */}
      <ul className="mobile-nav">
        <li>
          INDUSTRIES <span>▾</span>
        </li>
        <li>
          PEOPLE <span>▾</span>
        </li>
        <li>
          RESOURCES <span>▾</span>
        </li>
        <li>INVESTOR RELATIONS</li>
      </ul>

      {/* BUTTON */}
      <button className="mobile-cta">
        Get a Quote Now →
      </button>

      {/* EXTRA LINKS */}
      <div className="mobile-links">
        <p>CSR POLICY</p>
        <p>WHISTLE BLOWER POLICY</p>
        <p>DISCLOSURE</p>
      </div>

      {/* SOCIAL ICONS */}
      <div className="social-icons">
        <i>𝕏</i>
        <i>f</i>
        <i>◎</i>
        <i>in</i>
        <i>▶</i>
      </div>

    </div>

    </header>
  );
};

export default Header;