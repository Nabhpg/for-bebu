
import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from 'framer-motion';

const PhotoCard: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  // Motion values for tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Softer springs for more premium "heavy" glass feel
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = (mouseX / width) - 0.5;
    const yPct = (mouseY / height) - 0.5;

    x.set(xPct);
    y.set(yPct);
    setMousePos({ x: (mouseX / width) * 100, y: (mouseY / height) * 100 });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.5, ease: [0.23, 1, 0.32, 1] }}
      className="relative group perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d"
      }}
    >
      {/* Deep Glow Background */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-pink-600/30 via-purple-600/20 to-rose-400/30 rounded-[2rem] blur-2xl opacity-40 group-hover:opacity-80 transition duration-1000"></div>
      
      {/* Card Container */}
      <div className="relative overflow-hidden rounded-2xl border border-white/30 bg-white/5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-700 group-hover:shadow-pink-500/30">
        
        {/* Main Photo - updated to use local photo.jpg */}
        <motion.div style={{ filter: `brightness(${isHovered ? 1.05 : 1})` }}>
          <img 
            src="./photo.jpg" 
            alt="My Love"
            className="w-full max-w-md h-auto object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
            onError={(e) => {
              // Graceful fallback to a beautiful romantic image if local photo.jpg is not found
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800';
            }}
          />
        </motion.div>

        {/* Dynamic Glass Spotlight - follows cursor */}
        <div 
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(255,255,255,0.15) 0%, transparent 60%)`
          }}
        />

        {/* Moving Shimmer/Glare Line */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none skew-x-12"
          initial={{ x: '-150%' }}
          animate={isHovered ? { x: '150%' } : { x: '-150%' }}
          transition={{ 
            duration: 1.8, 
            repeat: Infinity, 
            repeatDelay: 0.5,
            ease: "easeInOut"
          }}
          style={{ width: '50%' }}
        />

        {/* Subtle Edge Reflection */}
        <div className="absolute inset-0 border-[0.5px] border-white/40 rounded-2xl pointer-events-none" />

        {/* Floating Label with Glassmorphism */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent backdrop-blur-[2px]">
          <motion.p 
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-white font-love text-3xl text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
          >
            My Everything
          </motion.p>
        </div>
      </div>

      {/* Enhanced Floating Particles on Hover */}
      <AnimatePresence>
        {isHovered && Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{ 
              opacity: [0, 1, 0], 
              scale: [0.5, 1.2, 0.8], 
              y: -80 - (Math.random() * 100), 
              x: (Math.random() - 0.5) * 250,
              rotate: Math.random() * 360
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 2 + Math.random(), 
              repeat: Infinity,
              delay: Math.random() * 0.5
            }}
            className="absolute top-1/2 left-1/2 text-pink-300 pointer-events-none drop-shadow-sm select-none"
          >
            {['❤️', '✨', '🌸', '💖'][Math.floor(Math.random() * 4)]}
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default PhotoCard;
