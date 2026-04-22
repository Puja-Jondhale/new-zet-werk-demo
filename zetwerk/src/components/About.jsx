import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about-container">
      <div className="about-wrapper">
        <p className="who-we-are">WHO WE ARE</p>

        <h1 className="main-heading">
          MAKE FOR INDIA,<br />
          MAKE FOR THE WORLD
        </h1>

        <p className="about-text">
          As a technology-led, asset-light manufacturing platform, we deliver
          diversified industrial products across sectors including utilities,
          renewables, consumer electronics, AI infrastructure, space & defence,
          oil & gas, and industrial automation and aerospace both in India and globally.

          Our manufacturing platform served 1100+ customers across 19 countries,
          through 5,400 third-party suppliers across 25 countries and 20+ owned
          manufacturing facilities across four countries.

          Our flexible, tech-enabled model orchestrates global supply chains
          to accelerate time-to-market and ensure quality at any scale. From design
          to logistics, we offer a "one-stop shop" for customers looking to purchase
          multiple products across categories.

          Serving everyone from startups to 98 of India’s Fortune 500 companies,
          we simplify the manufacturing lifecycle through a single, transparent
          platform that optimizes underutilized global capacity.
        </p>
      </div>
    </section>
  );
};

export default About;