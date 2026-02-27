import { useState } from 'react';
import Navbar from '../components/Navbar';
import { Calculator } from 'lucide-react';

export default function BMI() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();

    const heightInMeters = parseFloat(height) / 100;
    const weightInKg = parseFloat(weight);

    if (heightInMeters > 0 && weightInKg > 0) {
      const bmiValue = weightInKg / (heightInMeters * heightInMeters);
      setBmi(bmiValue.toFixed(1));

      if (bmiValue < 18.5) {
        setCategory('Underweight');
      } else if (bmiValue >= 18.5 && bmiValue < 25) {
        setCategory('Normal');
      } else if (bmiValue >= 25 && bmiValue < 30) {
        setCategory('Overweight');
      } else {
        setCategory('Obese');
      }
    }
  };

  const getCategoryColor = () => {
    switch (category) {
      case 'Underweight':
        return 'bg-blue-50 border-blue-300';
      case 'Normal':
        return 'bg-green-50 border-green-300';
      case 'Overweight':
        return 'bg-yellow-50 border-yellow-300';
      case 'Obese':
        return 'bg-red-50 border-red-300';
      default:
        return 'bg-gray-50 border-gray-300';
    }
  };

  const getCategoryTextColor = () => {
    switch (category) {
      case 'Underweight':
        return 'text-blue-700';
      case 'Normal':
        return 'text-green-700';
      case 'Overweight':
        return 'text-yellow-700';
      case 'Obese':
        return 'text-red-700';
      default:
        return 'text-gray-700';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12 opacity-0 animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            BMI Calculator
          </h1>
          <p className="text-xl text-gray-600">
            Calculate your Body Mass Index
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg opacity-0 animate-fade-up animation-delay-200">
          <form onSubmit={calculateBMI} className="space-y-6">
            <div>
              <label htmlFor="height" className="block text-sm font-medium text-gray-700 mb-2">
                Height (cm)
              </label>
              <input
                type="number"
                id="height"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                required
                min="100"
                max="250"
                className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
                Weight (kg)
              </label>
              <input
                type="number"
                id="weight"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                required
                min="30"
                max="300"
                className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <Calculator className="h-5 w-5" />
              <span>Calculate BMI</span>
            </button>
          </form>

          {bmi && (
            <div className={`mt-8 p-6 rounded-xl border-2 ${getCategoryColor()} animate-fade-in`}>
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-2">Your BMI</p>
                <p className={`text-5xl font-bold mb-4 ${getCategoryTextColor()}`}>{bmi}</p>
                <div className="inline-block px-4 py-2 bg-white rounded-lg shadow-sm">
                  <p className={`text-xl font-semibold ${getCategoryTextColor()}`}>{category}</p>
                </div>

                <div className="mt-6 text-left space-y-2 text-sm text-gray-600">
                  <p className="font-semibold">BMI Categories:</p>
                  <div className="space-y-1 ml-4">
                    <p>• Underweight: Below 18.5</p>
                    <p>• Normal: 18.5 - 24.9</p>
                    <p>• Overweight: 25.0 - 29.9</p>
                    <p>• Obese: 30.0 and above</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
