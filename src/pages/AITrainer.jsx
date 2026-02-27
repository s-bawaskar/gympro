import Navbar from '../components/Navbar';
import Chatbot from '../components/Chatbot';

export default function AITrainer() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            AI Fitness Trainer
          </h1>
          <p className="text-xl text-gray-600">
            Get personalized fitness advice powered by AI
          </p>
        </div>

        <Chatbot />
      </div>
    </div>
  );
}
