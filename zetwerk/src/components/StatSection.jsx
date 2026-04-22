import React from "react";
import "./StatSection.css";

const StatsSection = () => {
  return (
    <section className="stats-container">

      {/* LEFT IMAGE */}
      <div className="stats-left">
        <img src="/hp-stats-bg.jpg" alt="earth" />
      </div>

      {/* RIGHT CONTENT */}
      <div className="stats-right">

        <div className="stat-box">
          <h2>1100+</h2>
          <p className="title">CUSTOMERS</p>
          <span>ACTIVE CUSTOMERS ACROSS 19 COUNTRIES</span>
        </div>

        <div className="stat-box">
          <h2>5400+</h2>
          <p className="title">SUPPLIERS</p>
          <span>THIRD-PARTY SUPPLIERS ACROSS 26 COUNTRIES</span>
        </div>

        <div className="stat-box full">
          <h2>20+</h2>
          <p className="title">FACILITIES</p>
          <span>OWNED MANUFACTURING FACILITIES ACROSS 4 COUNTRIES</span>
        </div>

      </div>
    </section>
  );
};

export default StatsSection;