import React from 'react';

const FeatureSection = () => {
  const features = [
    {
      icon: '📱',
      title: 'Mobile App',
      description: 'Track your packages on the go with our iOS and Android apps.',
      color: 'bg-primary-50',
    },
    {
      icon: '🔔',
      title: 'Real-Time Notifications',
      description: 'Get instant updates via SMS, email, or push notifications.',
      color: 'bg-primary-50/70',
    },
    {
      icon: '🌍',
      title: 'Global Coverage',
      description: 'Track shipments across 200+ countries worldwide.',
      color: 'bg-primary-100/50',
    },
    {
      icon: '📊',
      title: 'Advanced Analytics',
      description: 'Detailed reports and insights about your shipments.',
      color: 'bg-primary-50/80',
    },
    {
      icon: '🤝',
      title: 'Multi-Carrier Support',
      description: 'Track packages from all major carriers in one place.',
      color: 'bg-primary-100/40',
    },
    {
      icon: '🔒',
      title: 'Secure Tracking',
      description: 'Your tracking information is encrypted and secure.',
      color: 'bg-primary-50/60',
    },
  ];

  return (
    <section id="services" className="py-16 bg-gradient-to-b from-white to-primary-50/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need for
            <span className="text-primary-600 block">Effortless Tracking</span>
          </h2>
          <p className="text-xl text-gray-600">
            Our platform offers comprehensive features to make package tracking simple, reliable, and efficient.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`${feature.color} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-primary-100/50`}
            >
              <div className="text-4xl mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="mt-20 pt-20 border-t border-primary-200">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Follow these simple steps to track your packages
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '1', title: 'Enter Tracking Number', description: 'Copy and paste your tracking number' },
              { number: '2', title: 'Click Track', description: 'Press the track button to begin' },
              { number: '3', title: 'View Status', description: 'See real-time updates and location' },
              { number: '4', title: 'Receive Updates', description: 'Get notifications until delivery' },
            ].map((step, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 group-hover:bg-primary-700 transition-colors shadow-lg group-hover:shadow-xl">
                  {step.number}
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-700 transition-colors">{step.title}</h4>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;