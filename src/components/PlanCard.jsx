import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PlanCard({ name, price, features, popular }) {
  return (
    <div className={`relative bg-white rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:-translate-y-2 ${
      popular
        ? 'border-2 border-blue-600 shadow-xl hover:shadow-2xl'
        : 'border border-gray-200 shadow-lg hover:shadow-2xl'
    }`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-md">
            Most Popular
          </span>
        </div>
      )}

      <h3 className="text-2xl font-bold text-gray-900 mb-2">{name}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold text-blue-600">₹{price}</span>
        <span className="text-gray-500">/month</span>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start space-x-3">
            <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/join"
        state={{ selectedPlan: name }}
        className={`block w-full text-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
          popular
            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
            : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
        }`}
      >
        Select Plan
      </Link>
    </div>
  );
}
