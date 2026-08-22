import React from 'react';
import projects from '../data/projects.json';

export default function Projects() {
  return (
    <section id="projects" className="section bg-alt">
      <div className="container">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image-placeholder">
                <span className="image-path">{project.image}</span>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <ul className="bullets">
                  {project.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
                <div className="tech-stack">
                  {project.tools.map((tool, idx) => (
                    <span key={idx} className="tech-badge">{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
