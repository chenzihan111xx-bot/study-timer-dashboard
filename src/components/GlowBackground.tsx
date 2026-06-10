import React from 'react';
import { motion } from 'motion/react';

export default function GlowBackground() {
  return (
    <div id="glow-bg-container" className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-[#070913] via-[#0b0e20] to-[#141b34]">
      {/* Ambient background light orbs */}
      <motion.div
        id="bg-orb-blue"
        className="absolute top-[10%] left-[15%] w-[450px] h-[450px] rounded-full bg-blue-500/10 blur-[130px]"
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 50, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        id="bg-orb-indigo"
        className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-indigo-500/8 blur-[150px]"
        animate={{
          x: [0, -60, 30, 0],
          y: [0, 40, -40, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        id="bg-orb-violet"
        className="absolute top-[40%] right-[25%] w-[350px] h-[350px] rounded-full bg-violet-500/6 blur-[120px]"
        animate={{
          scale: [0.9, 1.15, 0.9],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Subtle gird pattern overlay for digital depth */}
      <div 
        id="ambient-grid-overlay" 
        className="absolute inset-0 opacity-[0.02]" 
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />
    </div>
  );
}
