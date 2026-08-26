import React, { useRef, useMemo, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// --- Atmospheric Nebula Clouds ---
export const NebulaCloud = ({ position, color, scale }) => {
  const material = useMemo(() => new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color) }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        mvPosition.xy += position.xy; 
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float dist = distance(vUv, vec2(0.5));
        float alpha = smoothstep(0.5, 0.0, dist);
        gl_FragColor = vec4(uColor, alpha * 0.15); 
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

export default function Starfield() {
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

  const { positions, randoms, sizes, types } = useMemo(() => {
    const count = typeof window !== 'undefined' && window.innerWidth < 768 ? 250 : 650;
    const pos = new Float32Array(count * 3);
    const rand = new Float32Array(count);
    const sz = new Float32Array(count);
    const typ = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      const depthType = Math.random();
      let z;
      if (depthType < 0.6) z = -15 - Math.random() * 25; 
      else if (depthType < 0.9) z = -5 - Math.random() * 10; 
      else z = 5 - Math.random() * 10; 
      
      pos[i * 3] = (Math.random() - 0.5) * 60;     
      pos[i * 3 + 1] = (Math.random() - 0.5) * 60; 
      pos[i * 3 + 2] = z;                          

      const sizeType = Math.random();
      let size;
      if (sizeType < 0.80) {
        size = 0.8 + Math.random() * 0.6; 
      } else {
        size = 1.5 + Math.random() * 1.5; 
      }

      let type = 0;
      if (sizeType >= 0.80) {
        if (Math.random() > 0.6) {
          type = Math.random() > 0.85 ? 2.0 : 1.0; 
        }
      }

      rand[i] = Math.random(); 
      sz[i] = size;
      typ[i] = type;
    }
    return { positions: pos, randoms: rand, sizes: sz, types: typ };
  }, []);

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
        
        float individualSpeed = 0.1 + (aRandom * 0.2); 
        float individualPhase = aRandom * 100.0;
        
        if (aType > 0.5) {
           vAlpha = 0.85 + 0.15 * sin(uTime * individualSpeed + individualPhase);
        } else {
           if (aRandom > 0.8) {
              vAlpha = 0.5 + 0.5 * sin(uTime * individualSpeed + individualPhase);
           } else {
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
          float crossX = smoothstep(0.04, 0.0, abs(uv.x)) * smoothstep(0.5, 0.0, abs(uv.y));
          float crossY = smoothstep(0.04, 0.0, abs(uv.y)) * smoothstep(0.5, 0.0, abs(uv.x));
          float star = max(crossX, crossY);
          
          alpha = max(alpha, star * 1.5);
          
          if (vType > 1.5) {
             color = vec3(0.8, 0.1, 0.2); 
          } else {
             color = vec3(1.0, 1.0, 1.0); 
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
      const rotationSpeed = prefersReducedMotion ? 0.002 : 0.015;
      pointsRef.current.rotation.y += delta * rotationSpeed;
      pointsRef.current.rotation.x += delta * (rotationSpeed * 0.2);
    }
    
    if (groupRef.current && !prefersReducedMotion) {
      const targetX = state.pointer.x * 0.15;
      const targetY = state.pointer.y * 0.15;
      
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {nebulaData.map((data, i) => (
        <NebulaCloud key={i} {...data} />
      ))}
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
