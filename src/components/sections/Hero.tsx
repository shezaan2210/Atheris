import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { FadingVideo } from '../ui/FadingVideo';
import { Navbar } from '../layout/Navbar';
import { ArrowUpRight, PlayIcon } from '../icons/Icons';

// Upgraded BlurText that listens to the isReady prop
const BlurText = ({ text, className, isReady }: { text: string, className?: string, isReady: boolean }) => {
  const words = text.split(" ");
  return (
    <p className={className} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', rowGap: '0.1em' }}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ filter: 'blur(12px)', opacity: 0, y: 30 }}
          animate={isReady ? {
            filter: 'blur(0px)',
            opacity: 1,
            y: 0
          } : {}}
          transition={{
            duration: 1,
            ease: [0.16, 1, 0.3, 1], // Custom cinematic spring curve
            delay: isReady ? 0.2 + (i * 0.1) : 0 // Wait 0.2s after loader, then stagger
          }}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
};

// ... (Keep your PartnersMarquee component here) ...
const PartnersMarquee = () => { /* ... existing marquee code ... */ return <></> };

export const Hero = ({ isReady }: { isReady: boolean }) => {
  // Master container variant to handle the stagger
  const containerVariants : Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.6, // Wait for the preloader to zoom out before starting
      }
    }
  };

  const itemVariants : Variants = {
    hidden: { filter: 'blur(10px)', opacity: 0, y: 20 },
    visible: { 
      filter: 'blur(0px)', 
      opacity: 1, 
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col">
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4"
        className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0"
        style={{ width: "120%", height: "120%" }}
      />

      <div className="relative z-10 flex flex-col flex-1">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={isReady ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        >
          <Navbar />
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isReady ? "visible" : "hidden"}
          className="flex-1 flex flex-col items-center justify-center pt-24 px-4"
        >
          <motion.div variants={itemVariants} className="liquid-glass rounded-full flex items-center p-1 pr-3 gap-3 mb-4">
            <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded-full">New</span>
            <span className="text-sm text-white/90 font-body">Maiden Crewed Voyage to Mars Arrives 2026</span>
          </motion.div>

          {/* Pass isReady explicitly to BlurText */}
          <BlurText
            isReady={isReady}
            text="Venture Past Our Sky Across the Universe"
            className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] max-w-2xl justify-center tracking-[-4px]"
          />

          <motion.p variants={itemVariants} className="mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight text-center">
            Discover the universe in ways once unimaginable. Our pioneering vessels and breakthrough engineering bring deep-space exploration within reach—secure and extraordinary.
          </motion.p>

          <motion.div variants={itemVariants} className="flex items-center gap-6 mt-6">
            <button className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white flex items-center gap-2 transition-transform hover:scale-105 active:scale-95">
              Start Your Voyage <ArrowUpRight className="h-5 w-5" />
            </button>
            <button className="flex items-center gap-2 text-sm font-medium text-white hover:text-white/80 transition-colors">
              View Liftoff <PlayIcon className="h-4 w-4" />
            </button>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-stretch justify-center gap-4 mt-8">
            {/* ... Keep the stat cards exactly as they were ... */}
            <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] flex flex-col justify-between group hover:bg-white/5 transition-colors">
               <div className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">34.5 Min</div>
               <div className="text-xs text-white font-body font-light mt-2">Average Videos Watch Time</div>
            </div>
            <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] flex flex-col justify-between group hover:bg-white/5 transition-colors">
               <div className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">2.8B+</div>
               <div className="text-xs text-white font-body font-light mt-2">Users Across the Globe</div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isReady ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center w-full"
        >
          {/* <PartnersMarquee /> */}
        </motion.div>
      </div>
    </section>
  );
};