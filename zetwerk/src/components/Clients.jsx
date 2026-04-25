import React from "react";
import "./Clients.css";

const Clients = () => {
  return (
    <section className="clients-container">

      {/* LEFT TEXT */}
      <div className="clients-left">
        <p className="small-title">OUR CUSTOMERS</p>
        <h2>
          Zetwerk's manufacturing network caters to clients around the globe.
        </h2>
      </div>

      {/* RIGHT SLIDER */}
      <div className="clients-right">
        <div className="slider">
          <div className="slide-track">

            {/* LOGOS */}
            <img src="/acer.svg" alt="" />
            <img src="/bbl.svg" alt="" />
            <img src="/bharat-bijlee.svg" alt="" />
            <img src="/boat.svg" alt="" />
            <img src="/cg-power.svg" alt="" />
            <img src="/drdo.svg" alt="" />
            <img src="/headwater.svg" alt="" />
            <img src="/indian-oil.svg" alt="" />

            {/* duplicate */}
            <img src="/lt-mhi.svg" alt="" />
            <img src="/mortenson.svg" alt="" />
            <img src="/nalco.svg" alt="" />
            <img src="/nextpower.svg" alt="" />
            <img src="/nextracker.svg" alt="" />
            <img src="/noise.svg" alt="" />
            <img src="/nordex.svg" alt="" />
            <img src="/ntpc.svg" alt="" />

          </div>
        </div>
      </div>

    </section>
  );
};

export default Clients;