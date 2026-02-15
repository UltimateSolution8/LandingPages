import React from 'react';
import { motion } from 'framer-motion';

const Pricing = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section id="pricing" className="py-20" style={{ background: 'var(--secondary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold font-inter mb-4" style={{ color: 'var(--accent)' }}>Pricing</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Choose a plan that fits your needs and start growing your business with Rixly today.</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-8 max-w-lg mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Business Growth Plan */}
          <motion.div
            className="p-8 rounded-lg text-center relative"
            style={{ background: 'var(--accent)', color: 'var(--primary)' }}
            variants={cardVariants}
            whileHover={{ y: -5, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold z-10"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, duration: 0.3, type: 'spring' }}
            >
              67% OFF
            </motion.div>
            <h3 className="text-2xl font-semibold mb-4">Business Growth</h3>
            <div className="flex items-center justify-center gap-2 mb-2">
              <div className="text-2xl font-bold line-through" style={{ color: 'var(--primary)', opacity: 0.6 }}>$50</div>
              <div className="text-5xl font-bold">$16.99</div>
            </div>
            <p className="mb-8" style={{ color: 'var(--primary)', opacity: 0.8 }}>per month</p>
            <ul className="text-left mb-8 space-y-2">
              <li className="flex items-center"><span className="mr-2">✓</span> UNLIMITED <strong>100</strong> Posts to view</li>
              <li className="flex items-center"><span className="mr-2">✓</span> UNLIMITED <strong>50</strong> keyword matches</li>
              <li className="flex items-center"><span className="mr-2">✓</span> UNLIMITED <strong>15</strong> keywords monitored</li>
              <li className="flex items-center"><span className="mr-2">✓</span> 2 projects</li>
              <li className="flex items-center"><span className="mr-2">✓</span> Daily email notifications</li>
              <li className="flex items-center"><span className="mr-2">✓</span> Chat & email support</li>
              <li className="flex items-center"><span className="mr-2">✓</span> Detailed Basic reports</li>
            </ul>
            <motion.button
              className="w-full py-3 rounded-lg font-semibold"
              style={{ background: 'var(--primary)', color: 'var(--accent)' }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Get Started
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
