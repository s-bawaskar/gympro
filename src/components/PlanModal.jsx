import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PlanModal({ plan, isOpen, onClose }) {
  if (!isOpen) return null;

  const planDetails = {
    Basic: {
      description: "Perfect for beginners who want to start their fitness journey. Get access to all gym equipment and professional guidance to help you build healthy habits and achieve your initial fitness goals.",
      benefits: [
        "Access to all gym equipment during business hours",
        "One personal training session per week",
        "Locker facility for secure storage",
        "Basic fitness assessment",
        "Access to group classes",
        "Free gym orientation"
      ]
    },
    Pro: {
      description: "Designed for serious fitness enthusiasts who want to take their training to the next level. Get personalized attention, professional diet guidance, and comprehensive progress tracking to maximize your results.",
      benefits: [
        "Everything in Basic plan",
        "Three personal training sessions per week",
        "Customized diet and nutrition guidance",
        "Monthly progress tracking and analysis",
        "Priority booking for classes",
        "Access to premium equipment zone",
        "Nutritionist consultation",
        "Workout plan customization"
      ]
    },
    Elite: {
      description: "Our premium membership for those who demand the best. Get unlimited access to personal trainers, a dedicated fitness coach, and premium amenities that will transform your fitness journey into a luxury experience.",
      benefits: [
        "Everything in Pro plan",
        "Unlimited personal training sessions",
        "Dedicated personal trainer assigned to you",
        "Fully customized diet and meal plan",
        "Priority support and immediate assistance",
        "Access to spa and recovery facilities",
        "Exclusive member events and workshops",
        "24/7 gym access",
        "Complimentary guest passes",
        "Premium locker room access"
      ]
    }
  };

  const details = planDetails[plan.name] || planDetails.Basic;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center rounded-t-2xl">
          <h2 className="text-3xl font-bold text-gray-900">{plan.name} Plan</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition"
          >
            <X className="h-6 w-6 text-gray-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
            <div className="text-center">
              <p className="text-gray-600 mb-2">Monthly Price</p>
              <p className="text-5xl font-bold text-blue-600">₹{plan.price}</p>
              <p className="text-gray-500 mt-1">per month</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">About This Plan</h3>
            <p className="text-gray-600 leading-relaxed">{details.description}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Complete Features List</h3>
            <ul className="space-y-3">
              {details.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-0.5">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4">
            <Link
              to="/join"
              state={{ selectedPlan: plan.name }}
              className="block w-full text-center px-6 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-lg transition shadow-md"
            >
              Join This Plan
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
