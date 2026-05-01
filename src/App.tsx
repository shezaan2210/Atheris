import React, { useState } from 'react';
import { ReactLenis } from "lenis/react";
import { CustomCursor } from './components/ui/CustomCursor';
import { Preloader } from './components/ui/Preloader';
import { Hero } from './components/sections/Hero';
import { Capabilities } from './components/sections/Capabilities';
import { AnimatePresence } from 'framer-motion';

export default function App() {
  const [bootSequenceComplete, setBootSequenceComplete] = useState(false);

  return (
    <ReactLenis root options={{ lerp: 0.05, wheelMultiplier: 1, smoothWheel: true }}>
      <div className="w-full cursor-none bg-black">
        <CustomCursor />
        
        <AnimatePresence mode="wait">
          {!bootSequenceComplete && (
            <Preloader key="preloader" onComplete={() => setBootSequenceComplete(true)} />
          )}
        </AnimatePresence>

        {/* We keep the main container always mounted so videos preload, 
            but we pass down the boot state to trigger the staggered animations */}
        <main className="w-full">
          <Hero isReady={bootSequenceComplete} />
          <Capabilities />
        </main>
      </div>
    </ReactLenis>
  );
}