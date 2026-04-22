import React from "react";
import "./SuppliersSection.css";

const SuppliersSection = () => {
  return (
    <section className="suppliers-section">

      {/* REGIONS */}
      <div className="regions">

        <div className="region-card">
          <h3>NORTH AMERICA (2)</h3>
          <ul>
            <li>USA</li>
            <li>Mexico</li>
          </ul>
        </div>

        <div className="region-card">
          <h3>EUROPE (12)</h3>
          <div className="two-columns">
            <ul>
              <li>Switzerland</li>
              <li>Sweden</li>
              <li>Ireland</li>
              <li>Denmark</li>
              <li>Italy</li>
              <li>Poland</li>
            </ul>
            <ul>
              <li>UK</li>
              <li>Belgium</li>
              <li>Germany</li>
              <li>Spain</li>
              <li>Slovenia</li>
              <li>Finland</li>
            </ul>
          </div>
        </div>

        <div className="region-card">
          <h3>ASIA (10)</h3>
          <div className="two-columns">
            <ul>
              <li>India</li>
              <li>China</li>
              <li>South Korea</li>
              <li>Thailand</li>
              <li>Taiwan</li>
            </ul>
            <ul>
              <li>Singapore</li>
              <li>UAE</li>
              <li>Japan</li>
              <li>Vietnam</li>
              <li>Israel</li>
            </ul>
          </div>
        </div>

      </div>

      {/* STATS */}
      <div className="stats">

        <div className="stat">
          <h1>20+</h1>
          <p>OWNED FACILITIES ACROSS<br />INDIA, US, MEXICO, & EUROPE</p>
        </div>

        <div className="stat">
          <h1>5400+</h1>
          <p>SUPPLIERS ACROSS 25<br />COUNTRIES INCLUDING INDIA</p>
        </div>

        <div className="stat">
          <h1>1100+</h1>
          <p>CUSTOMERS SERVED ACROSS<br />19 COUNTRIES</p>
        </div>

      </div>

    </section>
  );
};

export default SuppliersSection;