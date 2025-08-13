import React from "react";
import "./Certifications.css"; // custom CSS

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding certifications-section">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <div className="cert-grid">
          <div className="cert-card">
            <h3>Object-Oriented System Development using UML, Java, Patterns</h3>
            <p className="issuer">Issued by: NPTEL</p>
          </div>
          <div className="cert-card">
            <h3>Java Programming Certificate</h3>
            <p className="issuer">Issued by: CodSoft</p>
          </div>
          <div className="cert-card">
            <h3>FULL STACK JAVA DEV: JAVA + JSP + SPRING + BOOT + JS + REACT</h3>
            <p className="issuer">Issued by: Udemy</p>
          </div>
          
        </div>
      </div>
    </section>
  );
}
