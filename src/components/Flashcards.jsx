import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { vehicles } from '../data/vehicles';

const Flashcards = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentVehicle = vehicles[currentIndex];

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % vehicles.length);
    setIsFlipped(false);
  };

  const prevCard = () => {
    setCurrentIndex((prev) => (prev - 1 + vehicles.length) % vehicles.length);
    setIsFlipped(false);
  };

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Vehicle Flashcards
          </h1>
          <p className="text-xl text-gray-600">
            Click the card to flip and learn! 📚✨
          </p>
        </div>

        {/* Card Counter */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg">
            <span className="text-lg font-semibold text-gray-700">
              Card {currentIndex + 1} of {vehicles.length}
            </span>
          </div>
        </div>

        {/* Flashcard Container */}
        <div className="flex justify-center mb-8">
          <div className="relative w-full max-w-md h-96">
            <div 
              className={`flashcard ${isFlipped ? 'flipped' : ''}`}
              onClick={flipCard}
            >
              {/* Front of Card */}
              <div className="flashcard-front bg-white rounded-3xl shadow-xl border-2 border-green-100 p-8 cursor-pointer hover:shadow-2xl transition-shadow duration-300">
                <div className="text-center h-full flex flex-col justify-center">
                  {/* Vehicle Image */}
                  <div className="w-full h-48 mb-6 rounded-2xl overflow-hidden bg-gray-50 shadow-inner">
                    <img
                      src={currentVehicle.image}
                      alt={currentVehicle.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Emoji and Name */}
                  <div className="text-5xl mb-4">{currentVehicle.emoji}</div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-4">
                    {currentVehicle.name}
                  </h3>

                  {/* Flip instruction */}
                  <div className="flex items-center justify-center gap-2 text-green-600">
                    <RotateCcw size={20} />
                    <span className="font-medium">Click to flip</span>
                  </div>
                </div>
              </div>

              {/* Back of Card */}
              <div className={`flashcard-back bg-white rounded-3xl shadow-xl border-2 border-blue-100 p-8 cursor-pointer hover:shadow-2xl transition-shadow duration-300 ${currentVehicle.color}`}>
                <div className="text-center h-full flex flex-col justify-center">
                  <div className="text-4xl mb-6">{currentVehicle.emoji}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">
                    About the {currentVehicle.name}
                  </h3>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    {currentVehicle.description}
                  </p>

                  {/* Flip back instruction */}
                  <div className="flex items-center justify-center gap-2 text-blue-600">
                    <RotateCcw size={20} />
                    <span className="font-medium">Click to flip back</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={prevCard}
            className="flex items-center gap-2 px-6 py-3 bg-white hover:bg-gray-50 rounded-2xl shadow-lg border-2 border-gray-100 transition-all duration-200 text-gray-700 font-medium"
          >
            <ChevronLeft size={24} />
            Previous
          </button>

          <button
            onClick={nextCard}
            className="flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-2xl shadow-lg transition-all duration-200 font-medium"
          >
            Next
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2">
          {vehicles.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setIsFlipped(false);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentIndex 
                  ? 'bg-green-500 scale-125' 
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>

      {/* CSS for flip animation */}
      <style jsx>{`
        .flashcard {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.6s;
        }

        .flashcard.flipped {
          transform: rotateY(180deg);
        }

        .flashcard-front,
        .flashcard-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .flashcard-back {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
};

export default Flashcards;