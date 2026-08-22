import React from 'react';
import HeroScene from './components/HeroScene';
import About from './components/About';
import Skills from './components/Skills';
import WorkExperience from './components/WorkExperience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './styles/theme.css';
import './App.css'; 

function App() {
  return (
    <>
      <div className="hero-container">
        <HeroScene />
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Piyush Shukla</h1>
            <p>Data Analyst & Full-Stack Developer</p>
          </div>
          <div className="scroll-cue">Scroll to explore</div>
        </div>
      </div>
      
      <main className="main-content">
        <About />
        <Skills />
        <WorkExperience />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

export default App;
