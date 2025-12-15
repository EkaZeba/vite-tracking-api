import React from 'react';
import HeroSection from '../components/HeroSection';
import TrackingCard from '../components/TrackingCard';
import FeatureSection from '../components/FeatureSection';

const Home = () => {
  const recentTrackings = [
    {
      trackingNumber: 'TRK-789456123',
      status: 'In Transit',
      origin: 'New York, NY',
      destination: 'Los Angeles, CA',
      estimatedDelivery: 'Dec 15, 2023',
      lastUpdate: '2 hours ago',
      icon: '🚚',
    },
    {
      trackingNumber: 'TRK-321654987',
      status: 'Delivered',
      origin: 'Chicago, IL',
      destination: 'Miami, FL',
      estimatedDelivery: 'Dec 10, 2023',
      lastUpdate: 'Yesterday',
      icon: '✅',
    },
    {
      trackingNumber: 'TRK-654123789',
      status: 'Out for Delivery',
      origin: 'Seattle, WA',
      destination: 'Denver, CO',
      estimatedDelivery: 'Today',
      lastUpdate: '1 hour ago',
      icon: '📦',
    },
    {
      trackingNumber: 'TRK-987321654',
      status: 'Pending',
      origin: 'Boston, MA',
      destination: 'Austin, TX',
      estimatedDelivery: 'Dec 18, 2023',
      lastUpdate: '5 hours ago',
      icon: '⏳',
    },
  ];

  return (
    <div>
      <HeroSection />
      
      {/* Recent Tracking Section */}
      <section id="tracking" className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Recent Trackings</h2>
              <p className="text-gray-600">Your recently tracked packages</p>
            </div>
            <button className="mt-4 md:mt-0 px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
              View All Trackings
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentTrackings.map((tracking, index) => (
              <TrackingCard key={index} {...tracking} />
            ))}
          </div>
        </div>
      </section>

      <FeatureSection />

      {/* About Section (placeholder) */}
      <section id="about" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">About TrackSync</h2>
          <p className="text-gray-600 max-w-3xl">TrackSync is a mock logistics UI built for the lab exercise. This section can be replaced with real company copy from the Figma design.</p>
        </div>
      </section>

      {/* Contact Section (placeholder) */}
      <section id="contact" className="py-16 bg-[#f8fbff]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h2>
          <p className="text-gray-700 max-w-3xl">
            Email: <a href="mailto:deppjerome@gmail.com" className="text-primary-700 hover:underline">deppjerome@gmail.com</a>
            {' '}— Phone: <a href="tel:+237654949440" className="text-primary-700 hover:underline">+237 654949440</a>
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Track Your Packages?
          </h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust TrackSync for their package tracking needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-7 py-3.5 bg-white text-blue-600 rounded-lg hover:bg-gray-100 font-semibold">
              Start Free Trial
            </button>
            <button className="px-7 py-3.5 border-2 border-white text-white rounded-lg hover:bg-white/10 font-semibold">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;