import React from "react";
import "./ZetwerkOS.css";

const ZetwerkOS = () => {
  return (
    <section className="zetwerk-container">

      <h1 className="title">THE ZETWERK OS</h1>

      <p className="subtitle">
        Zetwerk OS is our proprietary digital backbone, designed to orchestrate
        complex manufacturing programs across global suppliers, diverse
        geographies, and multi-category product lines. It transforms traditional
        supply chains into a synchronized, data-driven ecosystem.
      </p>

      <img
        src="/hp-zetwerk-os.svg"
        alt="Zetwerk OS Diagram"
        className="os-image"
      />

    </section>
  );
};

export default ZetwerkOS;