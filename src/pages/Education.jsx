import React from "react";
import "./Education.css"; // Import the new CSS file

export default function Education() {
  return (
    <section id="education" className="education-section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="timeline">
          <div className="timeline-item">
            <h3>B.Tech in Computer Science Engineering</h3>
            <p className="institute">
              Rajiv Gandhi University of Knowledge Technologies, Ongole
            </p>
            <span className="date">September 2022 – Present (Pursuing)</span>
            <p className="grade">Current CGPA: <strong>8.85</strong></p>
          </div>

          <div className="timeline-item">
            <h3>Pre-University Course</h3>
            <p className="institute">
              Rajiv Gandhi University of Knowledge Technologies, Ongole
            </p>
            <span className="date">June 2020 – September 2022</span>
            <p className="grade">CGPA: <strong>9.7</strong></p>
          </div>

          <div className="timeline-item">
            <h3>Secondary Education</h3>
            <p className="institute">ZPHS Mahammadhapuram</p>
            <span className="date">Completed in March 2020</span>
            <p className="grade">CGPA: <strong>10</strong></p>
          </div>
        </div>
      </div>
    </section>
  );
}
