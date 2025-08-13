import React from "react";
import "./Projects.css"; // Add styling here

export default function Projects() {
  const projectList = [
    {
      title: "Weather Forecast Application",
      description:
        "RESTful Spring Boot application fetching real-time weather data from OpenWeatherMap API. Uses Thymeleaf for UI, includes error handling, and Spring Web for REST integration.",
      tech: ["Spring Boot", "Thymeleaf", "REST API", "Java"],
      link: "https://github.com/Chandu078997/java_weather_forecast",
    },
    {
      title: "Currency Converter Web App",
      description:
        "Web-based currency converter using Java Servlets & JSP. Responsive UI with HTML/CSS and real-time exchange rates from a public API.",
      tech: ["Java", "Servlets", "JSP", "HTML", "CSS"],
      link: "https://github.com/Chandu078997/currency_converter_java",
    },
    {
      title: "ProjeXcel – Project Management Portal",
      description:
        "Full-stack portal with Spring Boot, React.js, and MySQL. Features role-based dashboards, project enrollment, deadline tracking, and Razorpay integration.",
      tech: ["Spring Boot", "React", "MySQL", "REST API"],
      link: "https://github.com/Chandu078997/projeXecel_frontend",
    },
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="container">
      <h2 style={{ 
    textAlign: 'center',   // Centers the heading
    color: 'blue' ,  fontSize: '2.5rem'       // Makes the text blue
}}>
  Featured Projects
</h2>
  <p className="subtitle">
          A showcase of innovative solutions I've built using cutting-edge technologies
        </p>
        <div className="projects-grid">
          {projectList.map((project, index) => (
            <div className="project-card" key={index}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-badge">{t}</span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="view-code-btn"
              >
                View Code
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 