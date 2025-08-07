import React, { useState } from 'react';
import { Heart, CheckCircle, AlertCircle } from 'lucide-react';
import { vehicles } from '../data/vehicles';

const FavoriteForm = () => {
  const [formData, setFormData] = useState({
    childName: '',
    favoriteVehicle: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Validate child name
    if (!formData.childName.trim()) {
      newErrors.childName = 'Please enter your name';
    } else if (formData.childName.trim().length < 2) {
      newErrors.childName = 'Name must be at least 2 characters';
    }

    // Validate favorite vehicle
    if (!formData.favoriteVehicle) {
      newErrors.favoriteVehicle = 'Please select your favorite vehicle';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setFormData({ childName: '', favoriteVehicle: '' });
    setErrors({});
    setIsSubmitted(false);
    setIsSubmitting(false);
  };

  if (isSubmitted) {
    const selectedVehicle = vehicles.find(v => v.id === formData.favoriteVehicle);
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 border-2 border-pink-100 text-center">
            <div className="mb-6">
              <CheckCircle className="text-green-500 mx-auto mb-4" size={80} />
            </div>

            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Thank You, {formData.childName}! 🎉
            </h1>

            {selectedVehicle && (
              <div className="mb-8">
                <div className="text-6xl mb-4">{selectedVehicle.emoji}</div>
                <p className="text-2xl text-gray-700 mb-4">
                  Your favorite vehicle is a <span className="font-bold text-pink-600">{selectedVehicle.name}</span>!
                </p>
                <div className="bg-pink-50 rounded-2xl p-6 max-w-md mx-auto">
                  <img
                    src={selectedVehicle.image}
                    alt={selectedVehicle.name}
                    className="w-full h-32 object-cover rounded-xl mb-4"
                  />
                  <p className="text-gray-700">{selectedVehicle.description}</p>
                </div>
              </div>
            )}

            <p className="text-xl text-gray-600 mb-8">
              Great choice! Keep learning about vehicles! 🚗✨
            </p>

            <button
              onClick={resetForm}
              className="px-8 py-4 bg-pink-500 hover:bg-pink-600 text-white rounded-2xl shadow-lg transition-all duration-200 font-semibold text-lg"
            >
              Submit Another Response
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Heart className="text-pink-600" size={48} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Your Favorite Vehicle
          </h1>
          <p className="text-xl text-gray-600">
            Tell us about yourself and your favorite vehicle! 💖
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8 border-2 border-pink-100">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Child Name Input */}
            <div>
              <label htmlFor="childName" className="block text-xl font-semibold text-gray-800 mb-3">
                What's your name? ✨
              </label>
              <input
                type="text"
                id="childName"
                name="childName"
                value={formData.childName}
                onChange={handleInputChange}
                className={`w-full px-6 py-4 text-lg border-2 rounded-2xl transition-all duration-200 ${
                  errors.childName 
                    ? 'border-red-300 bg-red-50 focus:border-red-400' 
                    : 'border-gray-200 bg-gray-50 focus:border-pink-400 focus:bg-white'
                } focus:outline-none focus:ring-0`}
                placeholder="Enter your name here..."
              />
              {errors.childName && (
                <div className="flex items-center gap-2 mt-2 text-red-600">
                  <AlertCircle size={16} />
                  <span className="text-sm font-medium">{errors.childName}</span>
                </div>
              )}
            </div>

            {/* Favorite Vehicle Select */}
            <div>
              <label htmlFor="favoriteVehicle" className="block text-xl font-semibold text-gray-800 mb-3">
                Which is your favorite vehicle? 🚗
              </label>
              <select
                id="favoriteVehicle"
                name="favoriteVehicle"
                value={formData.favoriteVehicle}
                onChange={handleInputChange}
                className={`w-full px-6 py-4 text-lg border-2 rounded-2xl transition-all duration-200 ${
                  errors.favoriteVehicle 
                    ? 'border-red-300 bg-red-50 focus:border-red-400' 
                    : 'border-gray-200 bg-gray-50 focus:border-pink-400 focus:bg-white'
                } focus:outline-none focus:ring-0`}
              >
                <option value="">Choose your favorite vehicle...</option>
                {vehicles.map((vehicle) => (
                  <option key={vehicle.id} value={vehicle.id}>
                    {vehicle.emoji} {vehicle.name}
                  </option>
                ))}
              </select>
              {errors.favoriteVehicle && (
                <div className="flex items-center gap-2 mt-2 text-red-600">
                  <AlertCircle size={16} />
                  <span className="text-sm font-medium">{errors.favoriteVehicle}</span>
                </div>
              )}
            </div>

            {/* Preview Selected Vehicle */}
            {formData.favoriteVehicle && (
              <div className="bg-pink-50 rounded-2xl p-6">
                {(() => {
                  const selected = vehicles.find(v => v.id === formData.favoriteVehicle);
                  return selected ? (
                    <div className="text-center">
                      <div className="text-4xl mb-3">{selected.emoji}</div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        Great choice! {selected.name}s are awesome!
                      </h3>
                      <img
                        src={selected.image}
                        alt={selected.name}
                        className="w-full max-w-xs h-24 object-cover rounded-xl mx-auto"
                      />
                    </div>
                  ) : null;
                })()}
              </div>
            )}

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-12 py-4 text-white rounded-2xl shadow-lg transition-all duration-200 font-semibold text-xl ${
                  isSubmitting
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-pink-500 hover:bg-pink-600 hover:shadow-xl transform hover:scale-105'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Submitting...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Heart size={24} />
                    Submit My Favorite
                  </div>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Fun Message */}
        <div className="mt-8 bg-white rounded-3xl p-6 shadow-lg border-2 border-purple-100 text-center">
          <div className="text-3xl mb-2">🌟</div>
          <p className="text-lg text-gray-700">
            Every vehicle is special in its own way, just like you!
          </p>
        </div>
      </div>
    </div>
  );
};

export default FavoriteForm;