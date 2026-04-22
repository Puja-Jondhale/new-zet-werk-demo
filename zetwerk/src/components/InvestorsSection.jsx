import React from "react";
import "./InvestorsSection.css";

const InvestorsSection = () => {
  return (
    <section className="investors-wrapper">

      {/* INVESTORS */}
      <div className="investors-top">

        <div className="left-text">
          <p className="small-heading">OUR INVESTORS</p>
          <h2>Backed by the best</h2>
        </div>

        <div className="logos-grid">
          <img src="/pic1.svg" alt="" />
          <img src="/pic2.svg" alt="" />
          <img src="/pic3.svg" alt="" />
          <img src="/pic4.svg" alt="" />
          <img src="/pic5.svg" alt="" />
          <img src="/pic6.svg" alt="" />
          <img src="/pic7.svg" alt="" />
          <img src="/pic8.svg" alt="" />
          <img src="/pic9.svg" alt="" />
          <img src="/pic10.svg" alt="" />
        </div>

      </div>

      {/* CERTIFICATIONS */}
      <div className="certifications">

        <div className="left-text">
          <p className="small-heading">CERTIFICATIONS</p>
        </div>

        <div className="cert-logos">
          <img src="/iso-1.svg" alt="" />
          <img src="/npc.svg" alt="" />
          <img src="/indian-railway.svg" alt="" />
          <img src="/eil.svg" alt="" />
          <img src="/asme.svg" alt="" />
        </div>

      </div>

      {/* CTA */}
      <div className="cta-section">
        <div className="cta-content">
          <h2>READY TO MANUFACTURE AT SCALE?</h2>
          <p>Tell us about your product. We'll figure out the rest.</p>
          <button>Contact us →</button>
        </div>
      </div>

    </section>
  );
};

export default InvestorsSection;