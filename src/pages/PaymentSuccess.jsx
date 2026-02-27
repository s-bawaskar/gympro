import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { CheckCircle } from 'lucide-react';

export default function PaymentSuccess() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl p-12 shadow-lg text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Payment Successful
          </h1>

          <p className="text-2xl text-gray-900 mb-6">
            Membership Activated
          </p>

          <p className="text-gray-600 mb-8">
            Congratulations! Your membership has been successfully activated. You can now access all the features and start your fitness journey with FitAI.
          </p>

          <Link
            to="/dashboard"
            className="inline-block px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
