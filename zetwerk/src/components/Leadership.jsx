import React from "react";
import "./Leadership.css";
import { FaLinkedinIn } from "react-icons/fa";

const team = [
  {
    name: "Amrit Acharya",
    role: "Co-founder & Chief Executive Officer",
    img: "/Amrit-Acharya.png",
  },
  {
    name: "Srinath Ramakrishnan",
    role: "Co-founder & Chief Operating Officer",
    img: "/Srinath-Ramakkrushnan.png",
  },
  {
    name: "Ankit Fatehpuria",
    role: "Chief Financial Officer",
    img: "/Ankit-Fatehpuria.png",
  },
  {
    name: "Rahul Sharma",
    role: "Managing Director, Precision Business (Electronics)",
    img: "/Rahul-Sharma.png",
  },
  {
    name: "Vishal Chaudhary",
    role: "Managing Director, Aerospace & Defence",
    img: "/Vishal-Chaudhary.png",
  },
  {
    name: "Subba Raju Komaravolu",
    role: "CEO, Energy & Capital Goods (India)",
    img: "/raju-komaravolu.png",
  },
  {
    name: "Vadim Yakubov",
    role: "CEO, Zetwerk USA & Europe",
    img: "/Vadim-Yakubov.png",
  },
  {
    name: "Ginu Nair",
    role: "Chief Human Resources Officer",
    img: "/ot-ginu-nair.png",
  },
  {
    name: "Rahul Agarwal",
    role: "Chief Product and Technology Officer",
    img: "/ot-rahul-agarwal.png",
  },
  {
    name: "Jayadevan PK",
    role: "Chief Marketing Officer",
    img: "/jayadevan-pk.png",
  },
];

const Leadership = () => {
  return (
    <section className="leadership">
      <div className="leadership-inner">

        {/* HEADER */}
        <div className="header">
          <p className="subtitle">OUR TEAM</p>
          <h1 className="title">Leadership</h1>
        </div>

        {/* GRID */}
        <div className="grid">
          {team.map((m, i) => (
            <div className="card" key={i}>

              <div className="avatar">
                <img src={m.img} alt={m.name} />

                {/* LINKEDIN ICON (HOVER ONLY) */}
                <div className="linkedin">
                  <FaLinkedinIn />
                </div>
              </div>

              <h3>{m.name}</h3>
              <p>{m.role}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Leadership;