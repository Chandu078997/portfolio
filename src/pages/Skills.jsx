import React from "react";
import "./Skills.css";

const skills = [
  "Java",
  "SQL",
  "JavaScript",
  "HTML",
  "CSS",
  "Spring Boot",
  "Hibernate",
  "Microservices",
  "Git","Oops"
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section section-padding">
      <div className="container">
        <h2 className="section-title">My Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, idx) => (
            <div key={skill} className="skill-card" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="skill-icon">{skill[0]}</div> {/* First letter circle */}
              <span className="skill-name">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
