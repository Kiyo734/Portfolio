import React from 'react';
import { Canvas } from '@react-three/fiber';
import Starfield from './Starfield';

export default function HeroScene() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }} eventSource={document.body}>
        <color attach="background" args={['#060608']} />
        <fog attach="fog" args={['#060608', 5, 30]} />
        <Starfield />
      </Canvas>
    </div>
  );
}
