import React, { useState } from 'react';
import projects from '../data/projects.json';
import { GithubIcon } from './icons';

function ProjectCard({ project }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const images = project.images || [];
  const hasMultiple = images.length > 1;

  const nextImg = () => {
    setCurrentIdx((prev) => (prev + 1) % images.length);
  };

  const prevImg = () => {
    setCurrentIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div className="project-card">
      <div className="project-carousel">
        <div className="carousel-images">
          {images.map((img, idx) => (
            <img 
              key={idx} 
              src={img} 
              alt={`${project.title} - ${idx + 1}`} 
              className={idx === currentIdx ? 'active' : ''}
            />
          ))}
        </div>
        {hasMultiple && (
          <>
            <button className="carousel-btn prev" onClick={prevImg} aria-label="Previous image">‹</button>
            <button className="carousel-btn next" onClick={nextImg} aria-label="Next image">›</button>
            <div className="carousel-indicators">
              {images.map((_, idx) => (
                <span 
                  key={idx} 
                  className={`dot ${idx === currentIdx ? 'active' : ''}`}
                  onClick={() => setCurrentIdx(idx)}
                ></span>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="project-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ marginBottom: 0 }}>{project.title}</h3>
          {project.github && (
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="github-icon-link"
            >
              <GithubIcon />
            </a>
          )}
        </div>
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
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section bg-alt">
      <div className="container">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
