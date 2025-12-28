
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChevronDown } from 'lucide-react';
import { REASONS } from '../constants';

const ReasonsDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full max-w-2xl mt-12 flex flex-col items-center">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-3 px-8 py-4 bg-white/5 backdrop-blur-lg border border-white/20 rounded-full text-white font-serif-dreamy text-xl hover:bg-white/10 transition-all duration-300 shadow-lg hover:shadow-pink-500/20"
      >
        <Heart className={`w-6 h-6 text-pink-400 transition-transform duration-500 ${isOpen ? 'scale-125' : 'group-hover:scale-110'}`} fill={isOpen ? 'currentColor' : 'none'} />
        <span>100 Reasons Why I Love You</span>
        <ChevronDown className={`w-5 h-5 transition-transform duration-500 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="overflow-hidden w-full mt-6 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 max-h-[60vh] overflow-y-auto"
          >
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {REASONS.map((reason, idx) => (
                <motion.div
                  key={reason.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.02 }}
                  className="flex gap-4 items-start p-3 rounded-lg hover:bg-white/5 transition-colors group"
                >
                  <span className="text-pink-400 font-bold min-w-[30px]">{reason.id}.</span>
                  <p className="text-mistyGrey group-hover:text-white transition-colors leading-relaxed">
                    {reason.text}
                  </p>
                </motion.div>
              ))}
            </div>
            
            <div className="p-6 text-center border-t border-white/10 bg-black/20">
              <p className="font-love text-3xl text-pink-300">And many more yet to be discovered...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReasonsDropdown;
