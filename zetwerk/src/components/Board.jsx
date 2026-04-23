import React from "react";
import "./Board.css";
import { FaLinkedinIn } from "react-icons/fa";

const members = [
  {
    name: "Amrit Acharya",
    role: "Co-founder & Chief Executive Officer",
    img: "/Amrit-Acharya.png",
    linkedin: "#",
  },
  {
    name: "Srinath Ramakrishnan",
    role: "Co-founder & Chief Operating Officer",
    img: "/Srinath-Ramakkrushnan.png",
    linkedin: "#",
  },
  {
    name: "Jai Shankar Krishnan",
    role: "Non-Executive Independent Director",
    img: "/jai-shankar-krishnan.png",
    linkedin: "#",
  },
  {
    name: "Sanjiv Rangrass",
    role: "Non-Executive Independent Director",
    img: "/Sanjiv-Rangrass.png",
    linkedin: "#",
  },
  {
    name: "Vinod Kumar Dasari",
    role: "Non-Executive Independent Director",
    img: "/Vinod-Kumar-Dasari.png",
    linkedin: "#",
  },
  {
    name: "Aruna Sundararajan",
    role: "Non-Executive Independent Director",
    img: "/aruna-sundararajan.jpeg",
    linkedin: "#",
  },
  {
    name: "Shailesh Lakhani",
    role: "Non-Executive, Non-Independent Director",
    img: "/Shailesh-Lakhani.png",
    linkedin: "#",
  },
  {
    name: "Prayank Swaroop",
    role: "Nominee Director",
    img: "/Prayank-Swaroop.png",
    linkedin: "#",
  },
];

const Board = () => {
  return (
    <section className="board">
      <div className="board-inner">

        {/* HEADER */}
        <div className="header">
          <p className="subtitle">BOARD & ADVISORS</p>
          <h1 className="title">Guided by Experience</h1>
        </div>

        {/* GRID */}
        <div className="grid">
          {members.map((m, i) => (
            <div className="card" key={i}>

              <div className="avatar">
                <img src={m.img} alt={m.name} />

                {/* LINKEDIN ICON (HOVER ONLY) */}
                <a
                  href={m.linkedin}
                  className="linkedin"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaLinkedinIn />
                </a>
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

export default Board;