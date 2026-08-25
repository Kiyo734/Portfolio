import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const glowRef = useRef(null);
  
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Disable custom cursor on touch devices
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsTouch(true);
      return;
    }

    // Hide native cursor site-wide
    document.documentElement.style.cursor = 'none';
    const styleEl = document.createElement('style');
    styleEl.innerHTML = `* { cursor: none !important; }`;
    document.head.appendChild(styleEl);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let cursorX = mouseX;
    let cursorY = mouseY;
    let rotation = 0;
    
    let lastTime = performance.now();
    let lastMouseX = mouseX;
    let lastMouseY = mouseY;
    
    // Store hovered state for slight scale
    let isHovering = false;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Check if hovering clickable element
      const target = e.target;
      isHovering = target.closest('a, button, input, textarea, [role="button"]') !== null;
    };

    const onMouseDown = () => {
      if (glowRef.current) {
        // Trigger click glow
        glowRef.current.style.transition = 'none';
        glowRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) scale(1)`;
        glowRef.current.style.opacity = '0.8';
        
        // Force reflow
        void glowRef.current.offsetWidth;
        
        glowRef.current.style.transition = 'opacity 0.4s ease-out, transform 0.4s ease-out';
        glowRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) scale(2.5)`;
        glowRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);

    let animationFrameId;

    const render = (time) => {
      const dt = Math.min(time - lastTime, 32);
      lastTime = time;

      // Smooth follow
      cursorX += (mouseX - cursorX) * 0.3;
      cursorY += (mouseY - cursorY) * 0.3;

      // Calculate velocity for rotation
      const dx = mouseX - lastMouseX;
      const dy = mouseY - lastMouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      lastMouseX = mouseX;
      lastMouseY = mouseY;

      // Rotate based on speed, with slight decay to stop naturally
      rotation += dist * 0.2;

      if (cursorRef.current) {
        const scale = isHovering ? 1.2 : 1;
        cursorRef.current.style.transform = `translate3d(calc(${cursorX}px - 50%), calc(${cursorY}px - 50%), 0) rotate(${rotation}deg) scale(${scale})`;
      }
      
      if (glowRef.current && glowRef.current.style.opacity !== '0' && glowRef.current.style.opacity !== '') {
        // Don't update transform during click animation to let it scale from where it clicked
      } else if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) scale(0)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      cancelAnimationFrame(animationFrameId);
      document.head.removeChild(styleEl);
      document.documentElement.style.cursor = 'auto';
    };
  }, []);

  if (isTouch) return null;

  return (
    <>
      {/* Click Glow Effect */}
      <div 
        ref={glowRef}
        style={{
          position: 'fixed',
          top: -20, // center offset for 40x40 div
          left: -20,
          width: 40,
          height: 40,
          backgroundColor: 'rgba(200, 30, 30, 0.5)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          opacity: 0,
          filter: 'blur(8px)',
          willChange: 'transform, opacity',
        }}
      />
      {/* Custom Ring Cursor */}
      <div
        ref={cursorRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 32,
          height: 32,
          pointerEvents: 'none',
          zIndex: 9999,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          willChange: 'transform',
          transition: 'transform 0.1s ease-out', // smooth scaling for hover state
        }}
      >
        <svg viewBox="0 0 100 100" width="32" height="32" style={{ overflow: 'visible' }}>
          <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="2" strokeDasharray="70 13.77" />
          <circle cx="50" cy="10" r="4" fill="#c81e1e" />
          <circle cx="15.36" cy="70" r="4" fill="#c81e1e" />
          <circle cx="84.64" cy="70" r="4" fill="#c81e1e" />
          <circle cx="50" cy="50" r="2" fill="rgba(255, 255, 255, 0.8)" />
        </svg>
      </div>
    </>
  );
}
