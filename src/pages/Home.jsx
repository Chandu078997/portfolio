import React, { useState } from "react";
import "./Home.css";
import profile from "../assets/profile.jpg";

export default function Home() {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <section id="home" className="home section-padding">
      <div className="background-shapes">
        <span className="shape shape1"></span>
        <span className="shape shape2"></span>
        <span className="shape shape3"></span>
      </div>

      <div className="container home-grid">
        <div className="hero-left">
          <h1 className="hero-name">Gayam Chandana</h1>
          <p className="hero-tag">A java developer who builds smart systems with code & data</p>

          <p className="hero-desc">
          Enthusiastic and dedicated Java Developer fresher with a solid grasp of Core Java, OOP principles, and
hands-on experience in building simple web applications using Spring Boot and MySQL. Passionate about backend
development and eager to apply programming knowledge in a real-world software development environment </p>

      
          <div className="hero-cta">
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a href="/resume.pdf" className="btn-outline" target="_blank" rel="noreferrer">
              Download Resume
            </a>
          </div>
        </div>

        <aside className="hero-right">
          <img
            src={profile}
            alt="Gayam Chandana"
            className="profile"
            onClick={() => setModalOpen(true)}
            tabIndex={0}
            onKeyDown={e => (e.key === "Enter" ? setModalOpen(true) : null)}
            aria-label="Open profile photo"
            role="button"
          />
          <div className="contact-card">
            <h4>Contact</h4>
            <p>
              Email: <a href="mailto:gayamchandana@gmail.com">gayamchandana@gmail.com</a>
            </p>
            <p>
              Phone: <a href="tel:+919390593737">9390593737</a>
            </p>
            <p>Location: Andhra Pradesh, India</p>
          </div>
        </aside>

        {isModalOpen && (
          <div
            className="modal-overlay"
            onClick={() => setModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged profile photo"
          >
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <img src={profile} alt="Gayam Chandana Large" className="modal-profile" />
              <button className="modal-close" onClick={() => setModalOpen(false)} aria-label="Close modal">
                &times;
              </button>
              <p className="modal-caption">
                Gayam Chandana — A passionate developer building smart systems with code & data.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
