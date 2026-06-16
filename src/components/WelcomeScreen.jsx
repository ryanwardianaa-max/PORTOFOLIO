import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, MonitorPlay, Mountain } from 'lucide-react';

const WelcomeScreen = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onLoadingComplete();
          }, 800);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030014]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="flex flex-col items-center justify-center space-y-8 px-4">
        {/* Animated Icons */}
        <motion.div 
          className="flex gap-6 text-[#2997ff]"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Code2 size={40} className="animate-pulse" />
          <MonitorPlay size={40} className="animate-pulse animation-delay-2000" />
          <Mountain size={40} className="animate-pulse animation-delay-4000" />
        </motion.div>

        {/* Text */}
        <motion.div
          className="text-center space-y-2"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Ryan <span className="text-[#2997ff]">Wardiana</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-base font-medium tracking-wide">
            Portfolio Experience
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div 
          className="w-64 md:w-80 h-1 bg-white/10 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <motion.div 
            className="h-full bg-gradient-to-r from-[#0066cc] to-[#2997ff] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </motion.div>
        
        {/* Progress Text */}
        <motion.div
          className="text-gray-500 font-mono text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {progress}%
        </motion.div>
      </div>
    </motion.div>
  );
};

export default WelcomeScreen;
