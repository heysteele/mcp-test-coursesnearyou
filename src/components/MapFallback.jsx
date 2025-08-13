import React from 'react';

const MapFallback = () => {
  return (
    <div className="flex-1 relative h-full bg-gray-100">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="bg-blue-100 border border-blue-400 rounded-lg p-6 max-w-md">
            <h3 className="text-xl font-semibold text-blue-800 mb-3">🗺️ React Map Component</h3>
            <p className="text-blue-700 mb-4">
              React is working! This confirms the component is rendering correctly.
            </p>
            <div className="bg-blue-800 text-white rounded p-3 font-mono text-sm mb-4">
              Mapbox Token: pk.eyJ1IjoiY3Jvc3NmaXRtYXBzIiwiYSI6IkdUNkpPaEEifQ.4M2_W_3h0zY1lM6bjxdgZQ
            </div>
            <p className="text-blue-600 text-sm">
              If you see this, React is working and the Mapbox component should load next.
            </p>
          </div>
        </div>
      </div>
      
      {/* Map Controls Placeholder */}
      <div className="absolute top-6 right-6 flex flex-col gap-2 z-10">
        <div className="bg-white rounded w-10 h-20 flex flex-col shadow-lg">
          <button className="flex-1 flex items-center justify-center hover:bg-gray-50 transition-colors rounded-t">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"/>
            </svg>
          </button>
          <div className="border-b border-gray-200"></div>
          <button className="flex-1 flex items-center justify-center hover:bg-gray-50 transition-colors rounded-b">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z"/>
            </svg>
          </button>
        </div>
        
        <button className="bg-white rounded w-10 h-10 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-lg">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"/>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default MapFallback; 