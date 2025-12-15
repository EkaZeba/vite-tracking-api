import React from 'react';

const TrackingCard = ({ 
  trackingNumber, 
  status, 
  origin, 
  destination, 
  estimatedDelivery, 
  lastUpdate,
  icon
}) => {
  const statusColors = {
    'In Transit': 'bg-yellow-100 text-yellow-800',
    'Delivered': 'bg-green-100 text-green-800',
    'Pending': 'bg-gray-100 text-gray-800',
    'Out for Delivery': 'bg-primary-100 text-primary-800',
    'Exception': 'bg-red-100 text-red-800',
  };

  const statusIcons = {
    'In Transit': '🚚',
    'Delivered': '✅',
    'Pending': '⏳',
    'Out for Delivery': '📦',
    'Exception': '⚠️',
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">{icon || statusIcons[status] || '📦'}</span>
            <h3 className="text-lg font-bold text-gray-900">{trackingNumber}</h3>
          </div>
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusColors[status] || 'bg-gray-100 text-gray-800'}`}>
            {status}
          </span>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between">
          <span className="text-gray-500">From</span>
          <span className="font-medium">{origin}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">To</span>
          <span className="font-medium">{destination}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Estimated Delivery</span>
          <span className="font-medium text-blue-600">{estimatedDelivery}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Last Update</span>
          <span className="font-medium">{lastUpdate}</span>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
            View Details
          </button>
          <button className="text-gray-600 hover:text-gray-800 text-sm">
            Share Status
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrackingCard;