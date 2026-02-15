import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="bg-primary py-20 lg:py-32">
      <motion.div
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div className="mb-6" variants={itemVariants}>
          <span className="bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium">
            AI-Powered Reddit Intelligence
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-5xl lg:text-6xl xl:text-7xl font-bold font-inter text-accent mb-6 leading-tight"
          variants={itemVariants}
        >
          Turn Reddit into your growth engine
        </motion.h1>

        {/* Subtext */}
        <motion.p
          className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto"
          variants={itemVariants}
        >
          AI-powered monitoring, smart keyword tracking, and automated comment suggestions that turn Reddit conversations into real business opportunities.
        </motion.p>

        {/* Large CTA */}
        <motion.div variants={itemVariants}>
          <motion.button
            className="bg-accent text-primary px-12 py-5 rounded-lg font-semibold text-xl shadow-lg focus:outline-none focus:ring-4 focus:ring-accent focus:ring-opacity-50"
            whileHover={{ scale: 1.02, backgroundColor: 'var(--accent-hover)' }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            Get Started
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
