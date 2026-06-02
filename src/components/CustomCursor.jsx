"use client";

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Physics springs (outer ring has more lag/mass than the inner dot)
  const dotSpringConfig = { stiffness: 750, damping: 40, mass: 0.1 };
  const ringSpringConfig = { stiffness: 380, damping: 28, mass: 0.5 };

  const dotX = useSpring(mouseX, dotSpringConfig);
  const dotY = useSpring(mouseY, dotSpringConfig);
  const ringX = useSpring(mouseX, ringSpringConfig);
  const ringY = useSpring(mouseY, ringSpringConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      if (!e.target) return;
      
      const tag = e.target.tagName;
      const classList = e.target.classList;

      if (
        tag === 'A' ||
        tag === 'BUTTON' ||
        e.target.closest('button') ||
        e.target.closest('a') ||
        e.target.closest('.hover-card') ||
        e.target.closest('.category-tab') ||
        e.target.closest('.theme-toggle') ||
        tag === 'INPUT' ||
        tag === 'SELECT' ||
        tag === 'TEXTAREA' ||
        (classList && classList.contains('faq-header')) ||
        e.target.closest('.faq-header')
      ) {
        setHovered(true);
      }
    };

    const handleMouseOut = () => {
      setHovered(false);
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        className="custom-cursor-dot"
        style={{
          x: dotX,
          y: dotY,
          scale: clicked ? 0.6 : hovered ? 1.3 : 1
        }}
      />
      {/* Outer Ring */}
      <motion.div
        className="custom-cursor-ring"
        style={{
          x: ringX,
          y: ringY,
          scale: clicked ? 1.4 : hovered ? 2.0 : 1
        }}
      />
    </>
  );
}
