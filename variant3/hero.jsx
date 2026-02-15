import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = ({ theme }) => {
  const accent = `accent-${theme}`;
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -100]); // Parallax effect

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <img
          src="app-screenshot-blurred.jpg"
          alt="App Screenshot Background"
          className="w-full h-full object-cover filter blur-sm"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div> {/* Overlay for better text contrast */}
      </motion.div>

      {/* Frosted Glass Overlay Card with Blur Load Effect */}
      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, filter: 'blur(10px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <motion.div
          className="bg-white bg-opacity-20 backdrop-blur-md rounded-2xl p-8 md:p-12 shadow-2xl border border-white border-opacity-20"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className="text-center">
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold font-inter text-white mb-6 leading-tight"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              Transform Your Business with Userixly
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed max-w-2xl mx-auto"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              Streamline your operations, boost productivity, and drive growth with our intuitive SaaS platform designed for modern teams.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
            >
              <motion.button
                className={`bg-${accent} text-secondary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-opacity-90 hover:scale-105 transition-all duration-300 shadow-lg`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Free Trial
              </motion.button>
              <motion.button
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Watch Demo
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;