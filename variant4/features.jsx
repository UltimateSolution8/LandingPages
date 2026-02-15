import React from 'react';

const Features = ({ theme }) => {
  const primary = `primary-${theme}`;
  const accent = `accent-${theme}`;

  return (
    <section id="features" className="py-20 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-4xl lg:text-5xl font-bold font-inter text-${accent} text-center mb-16`}>
          Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className={`bg-${primary} p-8 rounded-lg text-center hover:bg-opacity-95 transition-colors duration-300`}>
            <svg
              className={`w-12 h-12 mx-auto mb-4 text-${accent} opacity-80`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
            <h3 className={`text-xl font-semibold text-${accent} mb-2`}>Real-Time Monitoring</h3>
            <p className="text-gray-600">Track performance metrics in real-time.</p>
          </div>
          <div className={`bg-${primary} p-8 rounded-lg text-center hover:bg-opacity-95 transition-colors duration-300`}>
            <svg
              className={`w-12 h-12 mx-auto mb-4 text-${accent} opacity-80`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <h3 className={`text-xl font-semibold text-${accent} mb-2`}>Advanced Analytics</h3>
            <p className="text-gray-600">Gain insights with powerful analytics.</p>
          </div>
          <div className={`bg-${primary} p-8 rounded-lg text-center hover:bg-opacity-95 transition-colors duration-300`}>
            <svg
              className={`w-12 h-12 mx-auto mb-4 text-${accent} opacity-80`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
            <h3 className={`text-xl font-semibold text-${accent} mb-2`}>Seamless Integration</h3>
            <p className="text-gray-600">Connect with your favorite tools.</p>
          </div>
          <div className={`bg-${primary} p-8 rounded-lg text-center hover:bg-opacity-95 transition-colors duration-300`}>
            <svg
              className={`w-12 h-12 mx-auto mb-4 text-${accent} opacity-80`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            <h3 className={`text-xl font-semibold text-${accent} mb-2`}>Enterprise Security</h3>
            <p className="text-gray-600">Protect your data with top-tier security.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;