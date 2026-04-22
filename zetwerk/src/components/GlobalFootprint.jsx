import React from "react";
import "./GlobalFootprint.css";

const GlobalFootprint = () => {
  return (
    <section className="footprint-container">

      {/* HEADER */}
      <div className="footprint-header">

        <div className="left">
          <p className="small-title">OUR FOOTPRINT</p>
          <h1>
            GLOBAL THINKING, LOCAL <br /> EXECUTION
          </h1>
        </div>

        <div className="right">
          <p>
            Our 'Make for India, Make for the World' approach allows us to
            optimize where and how products are manufactured. By combining
            geographic flexibility with digital control, Zetwerk helps
            customers navigate tariffs, reduce costs, and scale globally.
          </p>
        </div>

      </div>

      {/* MAP */}
      <div className="map-section">
        <img src="/hp-map.svg" alt="world map" />

        <span className="dot usa"></span>
        <span className="dot europe"></span>
        <span className="dot india"></span>
      </div>

    </section>
  );
};

export default GlobalFootprint;