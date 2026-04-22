import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <section className="hero">

        {/* BACKGROUND VIDEO */}
        <video autoPlay loop muted playsInline className="bg-video">
          <source src="/81241-576082910_medium.mp4" type="video/mp4" />
        </video>

        {/* OVERLAY */}
        <div className="overlay"></div>

        {/* CONTENT */}
        <div className="hero-content">
          <h1>
            Maximize <br />
            Manufacturing.
          </h1>

          <p>Catalyze the world's ideas into products.</p>

          <button className="learn-btn">Learn More →</button>
        </div>

      </section>
    </div>
  );
};

export default Home;