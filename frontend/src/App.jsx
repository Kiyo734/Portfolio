import React from 'react';
import HeroScene from './components/HeroScene';
import About from './components/About';
import Skills from './components/Skills';
import WorkExperience from './components/WorkExperience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import AudioController from './components/AudioController';
import './styles/theme.css';
import './App.css'; 

function App() {
  return (
    <>
      <CustomCursor />
      <AudioController />
      <HeroScene />
      <div className="hero-container">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Piyush Shukla</h1>
            <p>Turning data into decisions, and ideas into full-stack systems</p>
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
      <Footer />
    </>
  );
}

export default App;
