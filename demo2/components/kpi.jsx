import React, { useState, useEffect } from 'react';

const KPI = ({ theme }) => {
  const getAccentColor = () => {
    switch (theme) {
      case 'blue':
        return 'bg-blue-600';
      case 'teal':
        return 'bg-teal-600';
      default:
        return 'bg-blue-600';
    }
  };

  const kpis = [
    { label: 'Active Users', value: 10000000, suffix: 'M+', icon: '👥' },
    { label: 'Revenue Generated', value: 500, suffix: 'M$', icon: '💰' },
    { label: 'Uptime', value: 99.9, suffix: '%', icon: '⏱️' },
    { label: 'Integrations', value: 50, suffix: '+', icon: '🔗' },
  ];

  const Counter = ({ target, suffix }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      const increment = target / 100;
      const timer = setInterval(() => {
        setCount(prev => {
          if (prev >= target) return target;
          return prev + increment;
        });
      }, 30);
      return () => clearInterval(timer);
    }, [target]);

    return <span>{Math.floor(count)}{suffix}</span>;
  };

  return (
    <section className={`w-full ${getAccentColor()} text-white py-8`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {kpis.map((kpi, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="text-4xl mb-2">{kpi.icon}</div>
              <div className="text-3xl font-bold">
                <Counter target={kpi.value} suffix={kpi.suffix} />
              </div>
              <div className="text-sm opacity-90">{kpi.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KPI;