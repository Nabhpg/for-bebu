
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppState } from './types';
import Background3D from './components/Background3D';
import PhotoCard from './components/PhotoCard';
import ReasonsDropdown from './components/ReasonsDropdown';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.START);

  const startJourney = () => {
    setAppState(AppState.TRANSITION);
    // Wait for the transition "hyper zoom" to finish before showing main content
    setTimeout(() => {
      setAppState(AppState.MAIN);
    }, 2500);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden text-white">
      {/* Three.js Background Layer */}
      <Background3D appState={appState} />

      {/* UI Layers */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center px-4 overflow-y-auto pt-20 pb-20">
        
        <AnimatePresence mode="wait">
          {appState === AppState.START && (
            <motion.div
              key="start-screen"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.5, filter: 'blur(20px)' }}
              transition={{ duration: 1 }}
              className="text-center"
            >
              <h1 className="font-love text-6xl md:text-8xl mb-12 text-pink-200 drop-shadow-lg">
                Hello Bebu...
              </h1>
              <button
                onClick={startJourney}
                className="px-10 py-5 bg-pink-500/20 backdrop-blur-xl border-2 border-pink-400/50 rounded-full text-2xl md:text-3xl font-serif-dreamy hover:bg-pink-500/40 hover:scale-110 hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] transition-all duration-500 group"
              >
                <span className="relative z-10">Sorry pls click it ❤️</span>
                <div className="absolute inset-0 bg-pink-400/20 rounded-full scale-0 group-hover:scale-150 transition-transform duration-700 opacity-0 group-hover:opacity-100"></div>
              </button>
            </motion.div>
          )}

          {appState === AppState.TRANSITION && (
            <motion.div
              key="transition-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 flex items-center justify-center pointer-events-none"
            >
              <motion.div 
                animate={{ scale: [1, 2, 10], opacity: [0, 1, 0] }}
                transition={{ duration: 2.5 }}
                className="w-96 h-96 border-4 border-pink-300/30 rounded-full blur-2xl"
              />
            </motion.div>
          )}

          {appState === AppState.MAIN && (
            <motion.div
              key="main-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
              className="w-full max-w-4xl flex flex-col items-center pt-10"
            >
              <div className="text-center mb-12">
                <motion.h2 
                  initial={{ y: -20 }}
                  animate={{ y: 0 }}
                  className="font-serif-dreamy text-4xl md:text-5xl text-pink-100 mb-4 opacity-80"
                >
                  My Heart's Reflection
                </motion.h2>
                <p className="text-mistyGrey italic max-w-lg mx-auto font-light">
                  "In the middle of the mist, under the dusky skies, 
                  you're the only light that never fades."
                </p>
              </div>

              {/* Glassy Photo Display */}
              <PhotoCard />

              {/* 100 Reasons Dropdown */}
              <ReasonsDropdown />

              <footer className="mt-20 py-10 opacity-40 text-sm tracking-widest text-center">
                FOREVER & ALWAYS &bull; {new Date().getFullYear()}
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Vignette Overlay for cinematic look */}
      <div className="fixed inset-0 pointer-events-none shadow-[inset_0_0_200px_rgba(0,0,0,0.8)] z-20"></div>
      
      {/* Noise/Grain filter for hazy effect */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </div>
  );
};

export default App;
