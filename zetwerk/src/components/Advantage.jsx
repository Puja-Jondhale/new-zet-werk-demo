import React from "react";
import "./Advantage.css";

const Advantage = () => {
  return (
    <section className="advantage-section">

      {/* LEFT TEXT */}
      <div className="left">
        <h1>The Zetwerk Advantage</h1>
      </div>

      {/* RIGHT IMAGE */}
      <div className="right">
        <img
          src="/hp-zetwerk-advantage.png"
          alt="Zetwerk Advantage"
          className="circle-img"
        />
      </div>

    </section>
  );
};

export default Advantage;