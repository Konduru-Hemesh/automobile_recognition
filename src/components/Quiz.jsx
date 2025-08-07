import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, RotateCcw, Trophy, Star } from 'lucide-react';
import { vehicles } from '../data/vehicles';

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Generate quiz questions
  const generateQuestions = () => {
    const questionCount = 5;
    const shuffledVehicles = [...vehicles].sort(() => Math.random() - 0.5);
    const selectedVehicles = shuffledVehicles.slice(0, questionCount);

    const newQuestions = selectedVehicles.map((vehicle) => {
      // Get wrong options
      const wrongOptions = vehicles
        .filter(v => v.id !== vehicle.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 2)
        .map(v => v.name);

      // Combine and shuffle options
      const options = [vehicle.name, ...wrongOptions].sort(() => Math.random() - 0.5);

      return {
        vehicle,
        options,
        correctAnswer: vehicle.name
      };
    });

    setQuestions(newQuestions);
    setAnsweredQuestions(new Array(questionCount).fill(false));
  };

  useEffect(() => {
    generateQuestions();
  }, []);

  const handleAnswerSelect = (answer) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    setShowResult(true);

    if (answer === questions[currentQuestionIndex].correctAnswer) {
      setScore(prev => prev + 1);
    }

    // Mark question as answered
    const newAnswered = [...answeredQuestions];
    newAnswered[currentQuestionIndex] = true;
    setAnsweredQuestions(newAnswered);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizCompleted(false);
    generateQuestions();
  };

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-2xl font-semibold text-gray-600">Loading quiz...</div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  if (quizCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
    const isExcellent = percentage >= 80;
    const isGood = percentage >= 60;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-3xl shadow-xl p-8 border-2 border-purple-100">
            {/* Trophy */}
            <div className="mb-6">
              {isExcellent ? (
                <Trophy className="text-yellow-500 mx-auto mb-4" size={80} />
              ) : isGood ? (
                <Star className="text-blue-500 mx-auto mb-4" size={80} />
              ) : (
                <div className="text-6xl mb-4">🎯</div>
              )}
            </div>

            {/* Results */}
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Quiz Complete!
            </h1>
            
            <div className="text-6xl font-bold mb-4">
              <span className="text-green-500">{score}</span>
              <span className="text-gray-400"> / </span>
              <span className="text-blue-500">{questions.length}</span>
            </div>

            <div className="text-2xl font-semibold mb-6">
              {isExcellent && <span className="text-yellow-600">Excellent! 🌟</span>}
              {isGood && !isExcellent && <span className="text-blue-600">Good job! 👍</span>}
              {!isGood && <span className="text-purple-600">Keep practicing! 💪</span>}
            </div>

            <p className="text-lg text-gray-600 mb-8">
              You got {percentage}% of the questions correct!
            </p>

            {/* Restart Button */}
            <button
              onClick={restartQuiz}
              className="flex items-center gap-2 px-8 py-4 bg-purple-500 hover:bg-purple-600 text-white rounded-2xl shadow-lg transition-all duration-200 font-semibold text-lg mx-auto"
            >
              <RotateCcw size={24} />
              Take Quiz Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Vehicle Quiz
          </h1>
          <p className="text-xl text-gray-600">
            Can you identify this vehicle? 🤔
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold text-gray-700">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="text-lg font-semibold text-purple-600">
              Score: {score}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-purple-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border-2 border-purple-100">
          {/* Vehicle Image */}
          <div className="text-center mb-8">
            <div className="w-full max-w-sm h-48 mx-auto mb-6 rounded-2xl overflow-hidden bg-gray-50 shadow-inner">
              <img
                src={currentQuestion.vehicle.image}
                alt="Vehicle to identify"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-5xl mb-4">{currentQuestion.vehicle.emoji}</div>
            <h2 className="text-2xl font-bold text-gray-800">
              What vehicle is this?
            </h2>
          </div>

          {/* Answer Options */}
          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => {
              let buttonClass = "w-full p-6 rounded-2xl border-2 transition-all duration-200 text-xl font-semibold ";
              
              if (!showResult) {
                buttonClass += "bg-gray-50 border-gray-200 hover:bg-gray-100 hover:border-gray-300 text-gray-800";
              } else if (option === currentQuestion.correctAnswer) {
                buttonClass += "bg-green-100 border-green-300 text-green-800";
              } else if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
                buttonClass += "bg-red-100 border-red-300 text-red-800";
              } else {
                buttonClass += "bg-gray-100 border-gray-200 text-gray-600";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={showResult}
                  className={buttonClass}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && option === currentQuestion.correctAnswer && (
                      <CheckCircle className="text-green-600" size={28} />
                    )}
                    {showResult && option === selectedAnswer && option !== currentQuestion.correctAnswer && (
                      <XCircle className="text-red-600" size={28} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Result Message */}
          {showResult && (
            <div className="mt-6 text-center">
              {selectedAnswer === currentQuestion.correctAnswer ? (
                <div className="text-green-600 text-xl font-semibold">
                  🎉 Correct! Well done!
                </div>
              ) : (
                <div className="text-red-600 text-xl font-semibold">
                  Not quite! The correct answer is {currentQuestion.correctAnswer}
                </div>
              )}
            </div>
          )}

          {/* Next Button */}
          {showResult && (
            <div className="mt-8 text-center">
              <button
                onClick={nextQuestion}
                className="px-8 py-4 bg-purple-500 hover:bg-purple-600 text-white rounded-2xl shadow-lg transition-all duration-200 font-semibold text-lg"
              >
                {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quiz;