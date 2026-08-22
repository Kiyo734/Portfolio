import React from 'react';
import HeroScene from './components/HeroScene';
import './styles/theme.css';
import './App.css'; // We'll overwrite this with minimal hero styles

function App() {
  return (
    <>
      <HeroScene />
      
      <main className="hero-overlay">
        <div className="hero-content">
          <h1>Piyush Shukla</h1>
          <p>Data Analyst & Full-Stack Developer</p>
        </div>
        
        <div className="scroll-cue">
          Scroll to explore
        </div>
      </main>
    </>
  );
}

export default App;
