import React from "react";
import "./Board.css";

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
    <section className="board-section">

      <div className="container">
        <p className="subtitle">BOARD & ADVISORS</p>
        <h1 className="title">Guided by Experience</h1>

        <div className="board-grid">
          {members.map((member, index) => (
            <div className="card" key={index}>
              <div className="image-wrapper">
                <img src={member.img} alt={member.name} />
              </div>

              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Board;