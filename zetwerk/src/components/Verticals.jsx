import React from "react";
import "./Verticals.css";

const data = [
  {
    title: "Energy",
    desc: "Components and fabricated systems for renewables and power infrastructure.",
    img: "/energy.jpg",
  },
  {
    title: "Electronics",
    desc: "Assembly and vertical integration for India's leading consumer electronics brands.",
    img: "/electronics.jpg",
  },
  {
    title: "Aerospace & Defence",
    desc: "Precision components and systems for defence platforms and aerospace applications.",
    img: "/aerospace.jpg",
  },
  {
    title: "Commodities",
    desc: "Global sourcing and supply chain solutions.",
    img: "/commodities.jpg",
  },
  {
    title: "Infrastructure",
    desc: "End-to-end infra manufacturing and EPC solutions.",
    img: "/infrastructure.jpg",
  },
  {
    title: "Precision",
    desc: "High-precision manufacturing solutions.",
    img: "/precision.jpg",
  },
];

const Verticals = () => {
  return (
    <section className="verticals">
      <div className="verticals-inner">

        {/* HEADER */}
        <h1 className="heading">SIX VERTICALS. ONE STANDARD.</h1>

        {/* GRID → 2 ROWS × 3 COLUMNS */}
        <div className="grid">
          {data.map((item, i) => (
            <div
              className="card"
              key={i}
              style={{ backgroundImage: `url(${item.img})` }}
            >
              <div className="overlay">
                <div className="content">
                  <div className="text">
                    <h2>{item.title}</h2>
                    <p>{item.desc}</p>
                  </div>
                  <div className="arrow">›</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Verticals;
