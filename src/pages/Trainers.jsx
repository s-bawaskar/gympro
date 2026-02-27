import Navbar from '../components/Navbar';
import { Award, Trophy, FileText } from 'lucide-react';

export default function Trainers() {
  const trainers = [
    {
      name: 'Rahul Sharma',
      specialty: 'Weight Loss Specialist',
      experience: 5,
      image: 'https://images.pexels.com/photos/1229356/pexels-photo-1229356.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'Certified Nutrition Expert',
        'Weight Loss Coach of the Year 2022',
        'Helped 500+ clients achieve their goals'
      ],
      trophies: ['Best Trainer Award 2021', 'Excellence in Fitness 2023'],
      certifications: [
        'ACE Certified Personal Trainer',
        'Precision Nutrition Level 2',
        'NASM Weight Loss Specialist'
      ],
      description: 'Rahul is a certified nutrition expert with a proven track record in transformative weight loss programs. With over 5 years of experience, he has helped hundreds of clients achieve sustainable weight loss through personalized diet plans and effective workout routines. His holistic approach combines nutrition science with practical lifestyle modifications.'
    },
    {
      name: 'Priya Desai',
      specialty: 'Yoga Trainer',
      experience: 6,
      image: 'https://images.pexels.com/photos/4056535/pexels-photo-4056535.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'International Yoga Day Ambassador 2023',
        'Conducted 1000+ yoga sessions',
        'Specialized in therapeutic yoga'
      ],
      trophies: ['Yoga Excellence Award 2022', 'Wellness Champion 2021'],
      certifications: [
        'RYT 500 Registered Yoga Teacher',
        'Yoga Alliance Certified',
        'Therapeutic Yoga Specialist'
      ],
      description: 'Priya is an international yoga instructor specializing in holistic wellness and flexibility training. Her journey in yoga spans 6 years, during which she has mastered various styles including Hatha, Vinyasa, and therapeutic yoga. She believes in the transformative power of yoga for both mind and body, helping clients achieve balance, flexibility, and inner peace.'
    },
    {
      name: 'Amit Patil',
      specialty: 'Muscle Building Specialist',
      experience: 7,
      image: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'Former National Bodybuilding Champion',
        'Trained 300+ competitive athletes',
        'Published fitness author'
      ],
      trophies: ['Mr. India Finalist 2019', 'State Bodybuilding Champion 2018', 'Best Physique 2020'],
      certifications: [
        'NSCA Certified Strength Specialist',
        'Advanced Sports Nutrition',
        'Bodybuilding Coach Certification'
      ],
      description: 'Amit is a former bodybuilding champion with extensive expertise in strength training and muscle development. With 7 years of professional experience, he brings championship-level knowledge to every training session. His programs are designed to maximize muscle growth while maintaining proper form and preventing injuries. He specializes in creating personalized strength training programs for all fitness levels.'
    },
    {
      name: 'Sneha Kulkarni',
      specialty: 'Cardio Trainer',
      experience: 4,
      image: 'https://images.pexels.com/photos/3757376/pexels-photo-3757376.jpeg?auto=compress&cs=tinysrgb&w=800',
      achievements: [
        'Marathon Runner - Sub 3 hours',
        'HIIT Training Specialist',
        'Designed custom cardio programs for 400+ clients'
      ],
      trophies: ['Mumbai Marathon Winner 2022', 'Fitness Innovation Award 2023'],
      certifications: [
        'AFAA Certified Group Fitness',
        'TRX Suspension Training',
        'Indoor Cycling Instructor'
      ],
      description: 'Sneha is a dynamic cardio specialist and accomplished marathon runner. With 4 years of experience, she brings energy and expertise to every session. Her training philosophy focuses on building cardiovascular endurance while making workouts fun and engaging. She specializes in HIIT, running programs, and group fitness classes that keep clients motivated and achieving their cardio goals.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16 opacity-0 animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Expert Trainers
          </h1>
          <p className="text-xl text-gray-600">
            Meet the certified professionals who will guide your fitness journey
          </p>
        </div>

        <div className="space-y-8">
          {trainers.map((trainer, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-gray-200 opacity-0 animate-slide-up" style={{ animationDelay: `${index * 0.15}s` }}>
              <div className="grid md:grid-cols-3 gap-8 p-8">
                <div className="md:col-span-1">
                  <div className="relative w-full h-80 mb-6 rounded-xl overflow-hidden group">
                    <img
                      src={trainer.image}
                      alt={trainer.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-3 text-center">{trainer.name}</h3>
                  <p className="text-blue-600 font-semibold mb-2 text-center">{trainer.specialty}</p>
                  <p className="text-gray-500 text-sm text-center">{trainer.experience} years experience</p>
                </div>

                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">About</h4>
                    <p className="text-gray-600 leading-relaxed">{trainer.description}</p>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-3">
                      <Award className="h-5 w-5 text-blue-600" />
                      <h4 className="text-lg font-semibold text-gray-900">Achievements</h4>
                    </div>
                    <ul className="space-y-2">
                      {trainer.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-blue-600 mt-1">•</span>
                          <span className="text-gray-700">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-3">
                      <Trophy className="h-5 w-5 text-blue-600" />
                      <h4 className="text-lg font-semibold text-gray-900">Trophies & Awards</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {trainer.trophies.map((trophy, idx) => (
                        <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                          {trophy}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-3">
                      <FileText className="h-5 w-5 text-blue-600" />
                      <h4 className="text-lg font-semibold text-gray-900">Certifications</h4>
                    </div>
                    <ul className="space-y-2">
                      {trainer.certifications.map((cert, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="text-green-600 mt-1">✓</span>
                          <span className="text-gray-700">{cert}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
