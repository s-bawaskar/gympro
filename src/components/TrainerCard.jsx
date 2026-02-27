import { User } from 'lucide-react';

export default function TrainerCard({ name, specialty, experience }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
      <div className="flex items-center justify-center w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full shadow-lg">
        <User className="h-12 w-12 text-white" />
      </div>

      <h3 className="text-xl font-bold text-gray-900 text-center mb-2">{name}</h3>
      <p className="text-blue-600 text-center mb-2 font-medium">{specialty}</p>
      <p className="text-gray-500 text-center text-sm">{experience} years experience</p>
    </div>
  );
}
