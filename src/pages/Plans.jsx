import Navbar from '../components/Navbar';
import PlanCard from '../components/PlanCard';

export default function Plans() {
  const plans = [
    {
      name: 'Basic',
      price: 999,
      features: [
        'Access to gym equipment',
        '1 trainer session per week',
        'Locker facility',
        'Basic fitness assessment'
      ],
      popular: false
    },
    {
      name: 'Pro',
      price: 1999,
      features: [
        'All Basic features',
        'Equipment access',
        '3 trainer sessions per week',
        'Diet guidance',
        'Progress tracking',
        'Group classes access'
      ],
      popular: true
    },
    {
      name: 'Elite',
      price: 2999,
      features: [
        'All Pro features',
        'Unlimited trainer access',
        'Personalized diet plan',
        'Personal trainer',
        'Priority booking',
        'Spa access',
        'Nutrition counseling'
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16 opacity-0 animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Membership Plans
          </h1>
          <p className="text-xl text-gray-600">
            Choose the perfect plan for your fitness journey
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div key={index} className="opacity-0 animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <PlanCard {...plan} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
