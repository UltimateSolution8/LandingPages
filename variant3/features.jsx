import React from 'react';
import { motion } from 'framer-motion';

const Features = ({ theme }) => {
  const accent = `accent-${theme}`;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      id="features"
      className="py-20 bg-gray-50"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Why It Matters - 3 Column Stats */}
        <motion.div className="text-center mb-20" variants={itemVariants}>
          <motion.h2
            className="text-5xl font-bold font-inter text-gray-900 mb-12"
            variants={itemVariants}
          >
            Why It Matters
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="text-6xl font-bold text-gray-900 mb-4">10M+</div>
              <p className="text-xl text-gray-700">Active Users Worldwide</p>
            </motion.div>
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="text-6xl font-bold text-gray-900 mb-4">99.9%</div>
              <p className="text-xl text-gray-700">Uptime Guarantee</p>
            </motion.div>
            <motion.div
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <div className="text-6xl font-bold text-gray-900 mb-4">24/7</div>
              <p className="text-xl text-gray-700">Customer Support</p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Features - 4 Card Grid */}
        <div className="mb-20">
          <h2 className="text-5xl font-bold font-inter text-gray-900 text-center mb-12">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
              <img src="icon-monitoring.svg" alt="Monitoring Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Real-Time Monitoring</h3>
              <p className="text-gray-700">Track performance metrics in real-time with intuitive dashboards.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
              <img src="icon-analytics.svg" alt="Analytics Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Advanced Analytics</h3>
              <p className="text-gray-700">Gain insights with powerful analytics and customizable reports.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
              <img src="icon-integration.svg" alt="Integration Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Seamless Integration</h3>
              <p className="text-gray-700">Connect with your favorite tools and platforms effortlessly.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 text-center">
              <img src="icon-security.svg" alt="Security Icon" className="w-16 h-16 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Enterprise Security</h3>
              <p className="text-gray-700">Protect your data with top-tier security and compliance standards.</p>
            </div>
          </div>
        </div>

        {/* How It Works - Numbered Steps */}
        <motion.div className="mb-20" variants={itemVariants}>
          <motion.h2
            className="text-5xl font-bold font-inter text-gray-900 text-center mb-12"
            variants={itemVariants}
          >
            How It Works
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
          >
            <motion.div className="text-center" variants={itemVariants}>
              <motion.div
                className={`w-16 h-16 bg-${accent} text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                1
              </motion.div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Sign Up</h3>
              <p className="text-gray-700">Create your account in minutes with our simple onboarding process.</p>
            </motion.div>
            <motion.div className="text-center" variants={itemVariants}>
              <motion.div
                className={`w-16 h-16 bg-${accent} text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                2
              </motion.div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Integrate</h3>
              <p className="text-gray-700">Connect your existing tools and import your data seamlessly.</p>
            </motion.div>
            <motion.div className="text-center" variants={itemVariants}>
              <motion.div
                className={`w-16 h-16 bg-${accent} text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                3
              </motion.div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Monitor</h3>
              <p className="text-gray-700">Track performance and insights with real-time dashboards.</p>
            </motion.div>
            <motion.div className="text-center" variants={itemVariants}>
              <motion.div
                className={`w-16 h-16 bg-${accent} text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4`}
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                4
              </motion.div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Scale</h3>
              <p className="text-gray-700">Grow your business with scalable solutions and premium support.</p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Social Proof - Testimonials */}
        <motion.div variants={itemVariants}>
          <motion.h2
            className="text-5xl font-bold font-inter text-gray-900 text-center mb-12"
            variants={itemVariants}
          >
            What Our Customers Say
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
          >
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <p className="text-gray-700 mb-4 italic">"Userixly transformed our workflow. Highly recommend!"</p>
              <div className="flex items-center">
                <img src="avatar1.png" alt="Customer Avatar" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <p className="font-semibold text-gray-900">John Doe</p>
                  <p className="text-gray-600">CEO, TechCorp</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <p className="text-gray-700 mb-4 italic">"Incredible analytics and ease of use. Game changer."</p>
              <div className="flex items-center">
                <img src="avatar2.png" alt="Customer Avatar" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <p className="font-semibold text-gray-900">Jane Smith</p>
                  <p className="text-gray-600">CTO, InnovateInc</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <p className="text-gray-700 mb-4 italic">"Reliable and secure. Our team loves it."</p>
              <div className="flex items-center">
                <img src="avatar3.png" alt="Customer Avatar" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <p className="font-semibold text-gray-900">Mike Johnson</p>
                  <p className="text-gray-600">Manager, DataFlow</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default Features;