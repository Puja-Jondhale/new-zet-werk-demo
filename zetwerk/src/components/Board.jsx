import React from "react";
import "./Board.css";
import { FaLinkedinIn } from "react-icons/fa";

const members = [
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
    name: "Jai Shankar Krishnan",
    role: "Non-Executive Independent Director",
    img: "/jai-shankar-krishnan.png",
    // 👈 visible like screenshot
  },
  {
    name: "Sanjiv Rangrass",
    role: "Non-Executive Independent Director",
    img: "/Sanjiv-Rangrass.png",
  },
  {
    name: "Vinod Kumar Dasari",
    role: "Non-Executive Independent Director",
    img: "/Vinod-Kumar-Dasari.png",
  },
  {
    name: "Aruna Sundararajan",
    role: "Non-Executive Independent Director",
    img: "/aruna-sundararajan.jpeg",
  },
  {
    name: "Shailesh Lakhani",
    role: "Non-Executive, Non-Independent Director",
    img: "/Shailesh-Lakhani.png",
  },
  {
    name: "Prayank Swaroop",
    role: "Nominee Director",
    img: "/Prayank-Swaroop.png",
  },
];

const Board = () => {
  return (
    <section className="board">

      {/* HEADER */}
      <div className="board-header">
        <p className="subtitle">BOARD & ADVISORS</p>
        <h1 className="title">Guided by Experience</h1>
      </div>

      {/* GRID */}
      <div className="board-grid">
        {members.map((m, i) => (
          <div className="board-card" key={i}>

            <div className="board-avatar">
              <img src={m.img} alt={m.name} />

              {/* LINKEDIN */}
              <div className={`linkedin ${m.showIcon ? "always" : ""}`}>
                <FaLinkedinIn />
              </div>
            </div>

            <h3>{m.name}</h3>
            <p>{m.role}</p>

          </div>
        ))}
      </div>

    </section>
  );
};

export default Board;