import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Check, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import PlanModal from '../components/PlanModal';
import TrainerCard from '../components/TrainerCard';

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const plans = [
    {
      name: 'Basic',
      price: 999,
      features: [
        'Gym Equipment Access',
        'Locker Access',
        '1 Trainer Session Weekly',
        'Free Gym Orientation'
      ]
    },
    {
      name: 'Pro',
      price: 1999,
      features: [
        'Full Equipment Access',
        '3 Trainer Sessions Weekly',
        'Diet Guidance',
        'Progress Tracking',
        'Nutritionist Consultation'
      ]
    },
    {
      name: 'Elite',
      price: 2999,
      features: [
        'Unlimited Trainer Sessions',
        'Personal Trainer',
        'Diet Plan',
        'Priority Support',
        '24/7 Gym Access',
        'Spa Access'
      ]
    }
  ];

  const trainers = [
    {
      name: 'Rahul Sharma',
      specialty: 'Weight Loss Specialist',
      experience: 5,
      description: 'Certified nutrition expert with proven track record in transformative weight loss programs.',
      image: 'https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      name: 'Priya Desai',
      specialty: 'Yoga Trainer',
      experience: 6,
      description: 'International yoga instructor specializing in holistic wellness and flexibility training.',
      image: 'https://images.pexels.com/photos/4056535/pexels-photo-4056535.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      name: 'Amit Patil',
      specialty: 'Muscle Building',
      experience: 7,
      description: 'Former bodybuilding champion with expertise in strength training and muscle development.',
      image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const handleViewDetails = (plan) => {
    setSelectedPlan(plan);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Gym background"
          className="absolute inset-0 w-full h-full object-cover z-0"
        />

        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/70 z-10"></div>

        <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 opacity-0 animate-fade-up">
            FITAI GYM MEMBERSHIP
          </h1>
          <p className="text-2xl md:text-3xl text-gray-200 mb-12 font-light leading-relaxed opacity-0 animate-fade-up animation-delay-200">
            Train Smarter. Get Stronger.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-up animation-delay-400">
            <a
              href="#plans"
              className="px-10 py-4 bg-white text-gray-900 hover:bg-gray-100 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg inline-flex items-center justify-center"
            >
              View Plans
            </a>
            <Link
              to="/join"
              className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg inline-flex items-center justify-center"
            >
              Join Now
            </Link>
          </div>
        </div>
      </section>

      <section id="plans" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 opacity-0 animate-fade-up">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Choose Your Membership Plan</h2>
            <p className="text-xl text-gray-600">Find the perfect plan that matches your fitness goals</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border border-gray-200 flex flex-col opacity-0 animate-slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="p-8 flex flex-col flex-1">
                  <div className="text-center mb-6">
                    <h3 className="text-4xl font-bold text-gray-900 mb-4">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-5xl font-bold text-blue-600">₹{plan.price}</span>
                      <span className="text-gray-500 text-lg">/month</span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase mb-4 tracking-wider">Includes</h4>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleViewDetails(plan)}
                    className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2 mt-auto"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 opacity-0 animate-fade-up">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Meet Our Trainers</h2>
            <p className="text-xl text-gray-600">Expert professionals dedicated to your success</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {trainers.map((trainer, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 opacity-0 animate-fade-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="relative h-64 overflow-hidden group">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 text-center mb-2">{trainer.name}</h3>
                  <p className="text-blue-600 text-center mb-1 font-semibold">{trainer.specialty}</p>
                  <p className="text-gray-500 text-center text-sm mb-3">{trainer.experience} years experience</p>
                  <p className="text-gray-600 text-center text-sm leading-relaxed">{trainer.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center opacity-0 animate-fade-up animation-delay-600">
            <Link
              to="/trainers"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-md"
            >
              <span>Look At Our Trainers</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Dumbbell className="h-8 w-8 text-blue-500" />
                <span className="text-2xl font-bold">FitAI</span>
              </div>
              <p className="text-gray-400">
                Transform your fitness journey with AI-powered guidance and expert trainers.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
              <div className="space-y-2 text-gray-400">
                <p>123 Fitness Street, Mumbai, India</p>
                <p>Phone: +91 98765 43210</p>
                <p>Email: info@fitai.com</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link to="/plans" className="block text-gray-400 hover:text-white transition">
                  Membership Plans
                </Link>
                <Link to="/trainers" className="block text-gray-400 hover:text-white transition">
                  Our Trainers
                </Link>
                <Link to="/bmi" className="block text-gray-400 hover:text-white transition">
                  BMI Calculator
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 FitAI. All rights reserved.</p>
          </div>
        </div>
      </section>

      <PlanModal
        plan={selectedPlan}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
