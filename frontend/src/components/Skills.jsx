import React from 'react';

export default function Skills() {
  const skills = [
    "SQL",
    "Python",
    "Power BI / Tableau",
    "React",
    "Node.js",
    "Docker"
  ];

  return (
    <section id="skills" className="section bg-alt">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
