import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function AbstractObject() {
  const meshRef = useRef();

  useFrame((state) => {
    // Subtle reaction to mouse movement
    // state.pointer (formerly state.mouse) is normalized -1 to +1
    const targetX = state.pointer.x * 0.5;
    const targetY = state.pointer.y * 0.5;

    // Smoothly interpolate current rotation towards target rotation
    if (meshRef.current) {
      meshRef.current.rotation.y += (targetX - meshRef.current.rotation.y) * 0.05;
      meshRef.current.rotation.x += (-targetY - meshRef.current.rotation.x) * 0.05;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2, 1]} />
        <meshStandardMaterial 
          color="#c81e1e" 
          wireframe={true} 
          transparent={true}
          opacity={0.3}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1 }}>
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#c81e1e" />
        <AbstractObject />
      </Canvas>
    </div>
  );
}
