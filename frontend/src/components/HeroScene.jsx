import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// --- Atmospheric Nebula Clouds ---
const NebulaCloud = ({ position, color, scale }) => {
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        // Face the camera perfectly
        vec4 mvPosition = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        mvPosition.xy += position.xy; // Apply billboard effect
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float dist = distance(vUv, vec2(0.5));
        // extremely soft, blurred edges
        float alpha = smoothstep(0.5, 0.0, dist);
        gl_FragColor = vec4(uColor, alpha * 0.15); // very low opacity
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  }), [color]);
  
  return (
    <mesh position={position} scale={scale}>
      <planeGeometry args={[1, 1]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
};

function Starfield() {
  const groupRef = useRef();
  const pointsRef = useRef();
  const materialRef = useRef();
  
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler);
    } else {
      mediaQuery.addListener(handler);
    }
    
    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', handler);
      } else {
        mediaQuery.removeListener(handler);
      }
    };
  }, []);

  // --- Generate Stars ---
  const { positions, randoms, sizes, types } = useMemo(() => {
    // Adjusted particle count: removing the ~75% smallest stars leaves ~25% (from 2500 to ~650)
    const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 250 : 650;
    const pos = new Float32Array(count * 3);
    const rand = new Float32Array(count);
    const sz = new Float32Array(count);
    const typ = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      // Depth layering: Far (60%), Mid (30%), Near (10%)
      const depthType = Math.random();
      let z;
      if (depthType < 0.6) z = -15 - Math.random() * 25; // Far
      else if (depthType < 0.9) z = -5 - Math.random() * 10; // Mid
      else z = 5 - Math.random() * 10; // Near
      
      pos[i * 3] = (Math.random() - 0.5) * 60;     // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60; // y
      pos[i * 3 + 2] = z;                          // z

      // Size distribution: Medium (80%), Large/Feature (20%)
      const sizeType = Math.random();
      let size;
      if (sizeType < 0.80) {
        size = 0.8 + Math.random() * 0.6; // medium
      } else {
        size = 1.5 + Math.random() * 1.5; // large
      }

      // Type: 0 = Normal, 1 = Sparkle, 2 = Red Sparkle
      let type = 0;
      if (sizeType >= 0.80) {
        // A subset of large stars become sparkling feature stars
        if (Math.random() > 0.6) {
          type = Math.random() > 0.85 ? 2.0 : 1.0; 
        }
      }

      rand[i] = Math.random(); // Phase offset for twinkling
      sz[i] = size;
      typ[i] = type;
    }
    return { positions: pos, randoms: rand, sizes: sz, types: typ };
  }, []);

  // --- Generate Nebula Data ---
  const nebulaData = useMemo(() => {
    const arr = [];
    const colorChoices = ['#3a0008', '#2a002a', '#10002b', '#1a0000'];
    for(let i=0; i<15; i++) {
      arr.push({
        position: [(Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40, -10 - Math.random() * 20],
        color: colorChoices[Math.floor(Math.random() * colorChoices.length)],
        scale: 15 + Math.random() * 25
      });
    }
    return arr;
  }, []);

  const customMaterial = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#e8e6e3') }
    },
    vertexShader: `
      uniform float uTime;
      attribute float aRandom;
      attribute float aSize;
      attribute float aType;
      varying float vAlpha;
      varying float vType;
      void main() {
        vType = aType;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        
        gl_PointSize = (60.0 * aSize) / -mvPosition.z;
        
        // Randomize speed and phase per star
        float individualSpeed = 0.1 + (aRandom * 0.2); 
        float individualPhase = aRandom * 100.0;
        
        if (aType > 0.5) {
           // Feature stars (2-5%): bright with slow, subtle scintillation
           vAlpha = 0.85 + 0.15 * sin(uTime * individualSpeed + individualPhase);
        } else {
           // Normal stars
           if (aRandom > 0.8) {
              // ~20% of stars: gentle natural twinkling
              vAlpha = 0.5 + 0.5 * sin(uTime * individualSpeed + individualPhase);
           } else {
              // ~80% of stars: mostly stable, very subtle brightness variation
              vAlpha = 0.9 + 0.1 * sin(uTime * (individualSpeed * 0.5) + individualPhase);
           }
        }
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying float vAlpha;
      varying float vType;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float dist = length(uv);
        if (dist > 0.5) discard;
        
        vec3 color = uColor;
        float alpha = smoothstep(0.5, 0.1, dist);
        
        if (vType > 0.5) {
          // Add 4-point cross for sparkles
          float crossX = smoothstep(0.04, 0.0, abs(uv.x)) * smoothstep(0.5, 0.0, abs(uv.y));
          float crossY = smoothstep(0.04, 0.0, abs(uv.y)) * smoothstep(0.5, 0.0, abs(uv.x));
          float star = max(crossX, crossY);
          
          alpha = max(alpha, star * 1.5);
          
          if (vType > 1.5) {
             color = vec3(0.8, 0.1, 0.2); // Crimson red
          } else {
             color = vec3(1.0, 1.0, 1.0); // Bright white
          }
        }
        
        gl_FragColor = vec4(color, alpha * vAlpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  }), []);

  useFrame((state, delta) => {
    if (materialRef.current && !prefersReducedMotion) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    
    if (pointsRef.current) {
      // Autonomous slow rotation
      const rotationSpeed = prefersReducedMotion ? 0.002 : 0.015;
      pointsRef.current.rotation.y += delta * rotationSpeed;
      pointsRef.current.rotation.x += delta * (rotationSpeed * 0.2);
    }
    
    if (groupRef.current && !prefersReducedMotion) {
      // Subtle mouse-based parallax
      const targetX = state.pointer.x * 0.15;
      const targetY = state.pointer.y * 0.15;
      
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Nebula Clouds */}
      {nebulaData.map((data, i) => (
        <NebulaCloud key={i} {...data} />
      ))}
      
      {/* Stars */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
          <bufferAttribute attach="attributes-aRandom" count={randoms.length} array={randoms} itemSize={1} />
          <bufferAttribute attach="attributes-aSize" count={sizes.length} array={sizes} itemSize={1} />
          <bufferAttribute attach="attributes-aType" count={types.length} array={types} itemSize={1} />
        </bufferGeometry>
        <primitive object={customMaterial} ref={materialRef} attach="material" />
      </points>
    </group>
  );
}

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
