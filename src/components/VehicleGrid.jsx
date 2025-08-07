import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { vehicles } from '../data/vehicles';

const VehicleGrid = () => {
  const [playingSound, setPlayingSound] = useState(null);

  const playVehicleSound = (vehicleId) => {
    // In a real app, this would play the actual sound file
    setPlayingSound(vehicleId);
    
    // Simulate sound playing duration
    setTimeout(() => {
      setPlayingSound(null);
    }, 1000);
    
    // Here you would play the actual sound:
    // const audio = new Audio(vehicle.sound);
    // audio.play();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Vehicle Recognition
          </h1>
          <p className="text-xl text-gray-600">
            Click on any vehicle to see and hear it! 🚗🔊
          </p>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {vehicles.map((vehicle) => (
            <button
              key={vehicle.id}
              onClick={() => playVehicleSound(vehicle.id)}
              className={`${vehicle.color} rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-white relative overflow-hidden ${
                playingSound === vehicle.id ? 'scale-110 shadow-2xl' : ''
              }`}
            >
              {/* Sound indicator */}
              {playingSound === vehicle.id && (
                <div className="absolute top-2 right-2 bg-green-500 rounded-full p-2 animate-pulse">
                  <Volume2 className="text-white" size={16} />
                </div>
              )}

              <div className="text-center">
                {/* Vehicle Image */}
                <div className="w-full h-32 mb-4 rounded-2xl overflow-hidden bg-white shadow-inner">
                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Emoji */}
                <div className="text-4xl mb-3">{vehicle.emoji}</div>

                {/* Vehicle Name */}
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {vehicle.name}
                </h3>

                {/* Click instruction */}
                <p className="text-sm text-gray-600 font-medium">
                  Click to hear!
                </p>
              </div>

              {/* Ripple effect for interaction */}
              {playingSound === vehicle.id && (
                <div className="absolute inset-0 bg-white opacity-20 rounded-3xl animate-ping"></div>
              )}
            </button>
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-white rounded-3xl p-8 shadow-lg border-2 border-blue-100">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              How to Play 🎮
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 rounded-2xl p-6">
                <div className="text-3xl mb-3">👆</div>
                <h4 className="font-semibold text-gray-800 mb-2">Step 1</h4>
                <p className="text-gray-600">Click on any vehicle picture</p>
              </div>
              <div className="bg-green-50 rounded-2xl p-6">
                <div className="text-3xl mb-3">🔊</div>
                <h4 className="font-semibold text-gray-800 mb-2">Step 2</h4>
                <p className="text-gray-600">Listen to the vehicle sound</p>
              </div>
              <div className="bg-purple-50 rounded-2xl p-6">
                <div className="text-3xl mb-3">🧠</div>
                <h4 className="font-semibold text-gray-800 mb-2">Step 3</h4>
                <p className="text-gray-600">Remember the vehicle name</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleGrid;