import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FadingVideo } from '../ui/FadingVideo';

interface CapabilityCard {
  title: string;
  desc: string;
  iconPath: string;
  tags: string[];
}

const TiltCard = ({ card }: { card: CapabilityCard }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col relative group cursor-none"
    >
      {/* Glare Effect */}
      <motion.div 
        className="absolute inset-0 rounded-[1.25rem] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: "radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, transparent 60%)",
          x: useTransform(mouseXSpring, [-0.5, 0.5], ["-50%", "50%"]),
          y: useTransform(mouseYSpring, [-0.5, 0.5], ["-50%", "50%"])
        }}
      />
      
      {/* Content wrapper with slight positive Z translation for parallax */}
      <div className="relative z-10 flex flex-col h-full transform-gpu translate-z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="w-[44px] h-[44px] liquid-glass rounded-[0.75rem] flex items-center justify-center shrink-0">
            <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d={card.iconPath} />
            </svg>
          </div>
          <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
            {card.tags.map((tag) => (
              <span key={tag} className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex-1"></div>
        
        <div className="mt-6">
          <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none">
            {card.title}
          </h3>
          <p className="mt-3 text-sm text-white/90 font-body font-light leading-snug max-w-[32ch]">
            {card.desc}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export const Capabilities: React.FC = () => {
  const cards: CapabilityCard[] = [
    {
      title: "AI Scenery",
      desc: "AI analyzes your product to create indistinguishable natural environments — from Icelandic cliffs to misty forests.",
      iconPath: "M5 21q-.825 0-1.412-.587T3 19V5q0-.825.588-1.412T5 3h14q.825 0 1.413.588T21 5v14q0 .825-.587 1.413T19 21H5Zm1-4h12l-3.75-5-3 4L9 13l-3 4Z",
      tags: ['Natural Context', 'Photo Realism', 'Infinite Settings', 'Eco-Vibe']
    },
    {
      title: "Batch Production",
      desc: "Style your entire product line in minutes. Create a unified visual identity for catalogues and social media without weeks of retouching.",
      iconPath: "M4 6.47 5.76 10H20v8H4V6.47M22 4h-4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.89-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4Z",
      tags: ['Scale Fast', 'Visual Consistency', 'Time Saver', 'Ready to Post']
    },
    {
      title: "Smart Lighting",
      desc: "Automatic lighting and material adjustment. Achieve flawless integration with realistic shadows and sunlight.",
      iconPath: "M9 21c0 .55.45 1 1 1h4c.55 0 1-.45 1-1v-1H9v1Zm3-19C8.14 2 5 5.14 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26c1.81-1.27 3-3.36 3-5.74 0-3.86-3.14-7-7-7Z",
      tags: ['Ray Tracing', 'Physical Shadows', 'Studio Quality', 'Sunlight Sync']
    }
  ];

  return (
    <section className="relative w-full min-h-screen bg-black overflow-hidden flex flex-col justify-center perspective-[1000px]">
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      
      <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-10 flex flex-col min-h-screen">
        <div className="mb-auto">
          <div className="text-sm font-body text-white/80 mb-6">// Capabilities</div>
          <h2 className="font-heading italic text-white text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px]">
            Production<br/>evolved
          </h2>
        </div>

        {/* Staggered Scroll Reveal Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16"
        >
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              variants={{
                hidden: { opacity: 0, y: 40, scale: 0.95 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  scale: 1,
                  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
                }
              }}
            >
              <TiltCard card={card} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};