import React, { useState } from "react";
import "./Header.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <div className="logo">ZETWERK</div>

        {/* DESKTOP MENU */}
        <nav className="nav-links">
          <a href="#">INDUSTRIES ▾</a>
          <a href="#">PEOPLE ▾</a>
          <a href="#">RESOURCES ▾</a>
          <a href="#">INVESTOR RELATIONS</a>
        </nav>

        <button className="quote-btn">Get a Quote Now →</button>

        {/* MOBILE HAMBURGER */}
        <div className="hamburger" onClick={() => setOpen(true)}>
          ☰
        </div>
      </header>

      {/* MOBILE SIDEBAR */}
      <div className={`sidebar ${open ? "active" : ""}`}>
        <div className="close" onClick={() => setOpen(false)}>✕</div>

        <a href="#">INDUSTRIES ▾</a>
        <a href="#">PEOPLE ▾</a>
        <a href="#">RESOURCES ▾</a>
        <a href="#">INVESTOR RELATIONS</a>

        <button className="mobile-btn">Get a Quote Now →</button>
      </div>

      {/* OVERLAY */}
      {open && <div className="overlay" onClick={() => setOpen(false)}></div>}
    </>
  );
}