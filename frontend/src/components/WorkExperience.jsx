import React from 'react';
import experiences from '../data/experience.json';

export default function WorkExperience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2>Work Experience</h2>
        <div className="experience-list">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="experience-header">
                <h3>{exp.role}</h3>
                <span className="company">{exp.company}</span>
                <span className="dates">{exp.startDate} — {exp.endDate}</span>
              </div>
              <ul className="bullets">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
              <div className="tech-stack">
                {exp.tech.map((techItem, idx) => (
                  <span key={idx} className="tech-badge">{techItem}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
