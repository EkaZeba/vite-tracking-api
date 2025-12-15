import React, { useState } from 'react';
import Button from './Button';

const HeroSection = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [isTracking, setIsTracking] = useState(false);

  const handleTrack = (e) => {
    e.preventDefault();
    if (trackingNumber.trim()) {
      setIsTracking(true);
      // Simulate API call
      setTimeout(() => {
        setIsTracking(false);
        alert(`Tracking number ${trackingNumber} found! (Mock result)`);
      }, 1500);
    }
  };

  const sampleTrackingNumbers = [
    'TRK-789456123',
    'TRK-321654987',
    'TRK-654123789',
  ];

  // Background image URL - Replace with your actual image URL
  const backgroundImageUrl = "https://images.unsplash.com/photo-1600166898405-da9535204843?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80";

  return (
    <section 
      id="home"
      className="relative py-24 md:py-32 bg-cover bg-center"
      style={{ backgroundImage: `url('${backgroundImageUrl}')` }}
    >
      {/* Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading with brown accent */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Track Your Shipments
            <span className="block text-primary-200 mt-2">With Precision & Care</span>
          </h1>
          
          {/* Subheading */}
          <p className="text-xl text-gray-100 mb-12 max-w-2xl mx-auto">
            Get real-time updates on your shipments worldwide. Our logistics platform ensures your packages arrive safely and on time.
          </p>

          {/* Floating Buttons Container */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Button 
              variant="primary" 
              size="lg"
              className="shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Start Tracking
              </div>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            >
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Schedule Pickup
              </div>
            </Button>
          </div>

          {/* Tracking Form Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 max-w-2xl mx-auto border border-gray-200">
            <form onSubmit={handleTrack} className="space-y-6">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Track a Package</h3>
                <p className="text-gray-600 mt-2">Enter your tracking number below</p>
              </div>
              
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-grow">
                  <input
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="Enter tracking number (e.g., TRK-123456789)"
                    className="w-full px-6 py-4 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  variant="primary" 
                  size="lg"
                  disabled={isTracking}
                  className="px-10"
                >
                  {isTracking ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                      </svg>
                      Tracking...
                    </span>
                  ) : 'Track Now'}
                </Button>
              </div>
              
              {/* Sample Tracking Numbers */}
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-3">Try these sample tracking numbers:</p>
                <div className="flex flex-wrap justify-center gap-3">
                  {sampleTrackingNumbers.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setTrackingNumber(num)}
                      className="text-sm text-primary-700 hover:text-primary-800 bg-primary-50 hover:bg-primary-100 px-4 py-2 rounded-lg transition-colors border border-primary-200"
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;