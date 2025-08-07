import React, { useState } from 'react';
import { Car, Home as HomeIcon, BookOpen, HelpCircle, Heart } from 'lucide-react';
import Home from './components/Home';
import VehicleGrid from './components/VehicleGrid';
import Quiz from './components/Quiz';
import Flashcards from './components/Flashcards';
import FavoriteForm from './components/FavoriteForm';

function App() {
  const [currentSection, setCurrentSection] = useState('home');

  const renderSection = () => {
    switch (currentSection) {
      case 'home':
        return <Home onNavigate={setCurrentSection} />;
      case 'vehicles':
        return <VehicleGrid />;
      case 'quiz':
        return <Quiz />;
      case 'flashcards':
        return <Flashcards />;
      case 'favorites':
        return <FavoriteForm />;
      default:
        return <Home onNavigate={setCurrentSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      {/* Navigation Bar */}
      {currentSection !== 'home' && (
        <nav className="bg-white shadow-sm border-b-2 border-blue-100 px-4 py-3">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <button
              onClick={() => setCurrentSection('home')}
              className="flex items-center gap-2 px-4 py-2 bg-blue-100 hover:bg-blue-200 rounded-xl transition-all duration-200 text-blue-800 font-medium"
            >
              <HomeIcon size={20} />
              Home
            </button>
            
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentSection('vehicles')}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 font-medium ${
                  currentSection === 'vehicles' 
                    ? 'bg-blue-200 text-blue-800' 
                    : 'bg-white hover:bg-blue-50 text-blue-600'
                }`}
              >
                <Car size={18} />
                <span className="hidden sm:inline">Vehicles</span>
              </button>
              
              <button
                onClick={() => setCurrentSection('flashcards')}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 font-medium ${
                  currentSection === 'flashcards' 
                    ? 'bg-green-200 text-green-800' 
                    : 'bg-white hover:bg-green-50 text-green-600'
                }`}
              >
                <BookOpen size={18} />
                <span className="hidden sm:inline">Cards</span>
              </button>
              
              <button
                onClick={() => setCurrentSection('quiz')}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 font-medium ${
                  currentSection === 'quiz' 
                    ? 'bg-purple-200 text-purple-800' 
                    : 'bg-white hover:bg-purple-50 text-purple-600'
                }`}
              >
                <HelpCircle size={18} />
                <span className="hidden sm:inline">Quiz</span>
              </button>
              
              <button
                onClick={() => setCurrentSection('favorites')}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 font-medium ${
                  currentSection === 'favorites' 
                    ? 'bg-pink-200 text-pink-800' 
                    : 'bg-white hover:bg-pink-50 text-pink-600'
                }`}
              >
                <Heart size={18} />
                <span className="hidden sm:inline">Faves</span>
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {renderSection()}
      </main>
    </div>
  );
}

export default App;