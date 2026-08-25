import React from 'react';

export default function Skills() {
  const skills = [
    "Java",
    "Python",
    "SQL",
    "JavaScript",
    "Spring Boot",
    "REST APIs",
    "Spring Security",
    "JWT",
    "React",
    "MySQL",
    "Oracle SQL",
    "Git",
    "Docker",
    "Selenium",
    "Power BI",
    "Tableau",
    "Pandas",
    "NumPy"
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
