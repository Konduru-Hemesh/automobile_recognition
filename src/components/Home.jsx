import React from 'react';
import { Car, BookOpen, HelpCircle, Heart, Volume2, Sparkles } from 'lucide-react';

const Home = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Car className="text-blue-600" size={48} />
            <Sparkles className="text-yellow-500" size={32} />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            Automobile Recognition
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-blue-600 mb-6">
            for Kids
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 font-medium">
            Click, Learn & Play with Vehicles! 🚗✨
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mb-12">
          <button
            onClick={() => onNavigate('vehicles')}
            className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-blue-100"
          >
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Car className="text-blue-600" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Vehicle Grid</h3>
              <p className="text-gray-600 text-lg">Click vehicles to see and hear them!</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('flashcards')}
            className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-green-100"
          >
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="text-green-600" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Flashcards</h3>
              <p className="text-gray-600 text-lg">Flip cards to learn about vehicles!</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('quiz')}
            className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-purple-100"
          >
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="text-purple-600" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Take Quiz</h3>
              <p className="text-gray-600 text-lg">Test your vehicle knowledge!</p>
            </div>
          </button>

          <button
            onClick={() => onNavigate('favorites')}
            className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-pink-100"
          >
            <div className="text-center">
              <div className="bg-pink-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Heart className="text-pink-600" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Favorites</h3>
              <p className="text-gray-600 text-lg">Tell us your favorite vehicle!</p>
            </div>
          </button>
        </div>

        {/* Fun Facts */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-yellow-100">
          <div className="text-center">
            <div className="flex justify-center items-center gap-2 mb-4">
              <Volume2 className="text-yellow-600" size={32} />
              <Sparkles className="text-yellow-500" size={24} />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Learning is Fun!</h3>
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div className="bg-blue-50 rounded-2xl p-4">
                <div className="text-3xl mb-2">👀</div>
                <p className="text-gray-700 font-medium">See vehicles</p>
              </div>
              <div className="bg-green-50 rounded-2xl p-4">
                <div className="text-3xl mb-2">🔊</div>
                <p className="text-gray-700 font-medium">Hear sounds</p>
              </div>
              <div className="bg-purple-50 rounded-2xl p-4">
                <div className="text-3xl mb-2">🧠</div>
                <p className="text-gray-700 font-medium">Learn names</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;