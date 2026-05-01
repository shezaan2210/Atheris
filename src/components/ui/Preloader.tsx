import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [bootText, setBootText] = useState("INITIATING_CORE_SYSTEMS");
  const [telemetry, setTelemetry] = useState<string[]>([]);

  // Sequences of fake boot logs to make it feel heavy
  const bootSequence = [
    "INITIATING_CORE_SYSTEMS...",
    "CALIBRATING_ORBITAL_TRAJECTORY...",
    "ENGAGING_WEBGL_SHADERS...",
    "SYNCING_PHYSICS_ENGINE...",
    "LOADING_TERRAIN_MAPS...",
    "PRESSURIZING_CABIN...",
    "SYSTEMS_NOMINAL. READY."
  ];

  useEffect(() => {
    // Progress and Boot Text Logic
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 1200); // Wait longer at 100% so they see the final "READY" state
          return 100;
        }
        const nextProgress = prev + Math.floor(Math.random() * 5) + 1;
        
        // Update boot text based on progress
        const sequenceIndex = Math.min(
          Math.floor((nextProgress / 100) * bootSequence.length),
          bootSequence.length - 1
        );
        setBootText(bootSequence[sequenceIndex]);

        return nextProgress;
      });
    }, 80);

    // Telemetry Data Generator (Flashing numbers on the side)
    const telemetryInterval = setInterval(() => {
      const newTelemetry = Array.from({ length: 8 }).map(() => {
        const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0').toUpperCase();
        const coord = (Math.random() * 100).toFixed(4);
        return `0x${hex} // ${coord}`;
      });
      setTelemetry(newTelemetry);
    }, 150);

    return () => {
      clearInterval(interval);
      clearInterval(telemetryInterval);
    };
  }, [onComplete]);

  const radius = 140;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (Math.min(progress, 100) / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        scale: 1.5, // Pushes the HUD *into* the camera to reveal the site
        filter: 'blur(20px)',
        transition: { duration: 1.4, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-[100] bg-black text-white overflow-hidden font-body flex items-center justify-center selection:bg-transparent cursor-none"
    >
      {/* Subtle CRT Scanline overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSJ0cmFuc3BhcmVudCIvPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIi8+Cjwvc3ZnPg==')] pointer-events-none z-10" />

      {/* --- CORNER BRACKETS (Framing the viewport) --- */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-white/20" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-white/20" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-white/20" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-white/20" />

      {/* --- TELEMETRY DATA (Right Side) --- */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col items-end gap-1 text-[10px] uppercase tracking-widest text-white/40 opacity-0 md:opacity-100">
        <div className="mb-4 text-white/20">UPLINK_DATA_STREAM</div>
        {telemetry.map((line, i) => (
          <div key={i} className="font-mono">{line}</div>
        ))}
      </div>

      {/* --- BOOT LOG (Bottom Left) --- */}
      <div className="absolute bottom-12 left-12 flex flex-col gap-2 text-[10px] uppercase tracking-widest text-white/50 max-w-[250px]">
        <motion.div 
          key={bootText}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-white font-mono"
        >
          &gt; {bootText}
        </motion.div>
        <div className="flex gap-1 mt-2">
          {Array.from({ length: 20 }).map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 flex-1 ${i < (progress / 100) * 20 ? 'bg-white' : 'bg-white/10'}`} 
            />
          ))}
        </div>
      </div>

      {/* --- CENTERPIECE (The Heavy Mechanisms) --- */}
      <div className="relative flex items-center justify-center w-[400px] h-[400px]">
        {/* Outer slow dashed ring */}
        <motion.svg 
          className="absolute inset-0 w-full h-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          <circle cx="200" cy="200" r="180" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 12" />
        </motion.svg>

        {/* Counter-rotating segmented ring */}
        <motion.svg 
          className="absolute inset-0 w-full h-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <circle cx="200" cy="200" r="160" fill="transparent" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="20 40" />
        </motion.svg>

        {/* Main Progress Ring */}
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="200" cy="200" r={radius}
            fill="transparent"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="4"
          />
          <motion.circle
            cx="200" cy="200" r={radius}
            fill="transparent"
            stroke="#ffffff"
            strokeWidth="4"
            strokeDasharray={circumference}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.1, ease: "linear" }}
            strokeLinecap="butt"
          />
        </svg>

        {/* Crosshairs */}
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/5 -translate-x-1/2" />
        <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-white/5 -translate-y-1/2" />

        {/* Center Typography */}
        <div className="relative flex flex-col items-center">
          <div className="text-[10px] uppercase tracking-[0.4em] text-white/40 mb-2">System Load</div>
          <div className="font-heading italic text-7xl tracking-tighter text-white flex items-baseline">
            {Math.min(progress, 100)}
            <span className="text-3xl font-body not-italic tracking-normal ml-1 text-white/50">%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};