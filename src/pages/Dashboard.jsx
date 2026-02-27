import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { supabase } from '../lib/supabaseClient';
import { User, CreditCard, Activity, CheckCircle } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [memberData, setMemberData] = useState(null);
  const [user, setUser] = useState(null);
  const [bmi, setBmi] = useState(null);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        navigate('/login');
        return;
      }

      setUser(user);

      const { data, error } = await supabase
        .from('members')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setMemberData(data);
        const heightInMeters = data.height / 100;
        const bmiValue = data.weight / (heightInMeters * heightInMeters);
        setBmi(bmiValue.toFixed(1));
      }
    } catch (error) {
      console.error('Error fetching member data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-gray-900 text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  if (!memberData) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center bg-white rounded-2xl p-12 shadow-lg">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">No Membership Found</h1>
            <p className="text-gray-600 mb-8">You haven't joined any membership yet.</p>
            <button
              onClick={() => navigate('/join')}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Join Now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12 opacity-0 animate-fade-up">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Welcome, {memberData.name}
          </h1>
          <p className="text-xl text-gray-600">
            Here's your fitness dashboard
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-up animation-delay-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">Profile</h3>
              <User className="h-8 w-8 text-blue-600" />
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-gray-500 text-sm">Name</p>
                <p className="text-gray-900 font-semibold">{memberData.name}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Email</p>
                <p className="text-gray-900 font-semibold">{memberData.email}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Phone</p>
                <p className="text-gray-900 font-semibold">{memberData.phone}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Age</p>
                <p className="text-gray-900 font-semibold">{memberData.age} years</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Fitness Goal</p>
                <p className="text-gray-900 font-semibold">{memberData.goal}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-up animation-delay-400">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">Membership</h3>
              <CreditCard className="h-8 w-8 text-blue-600" />
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-gray-500 text-sm">Plan</p>
                <p className="text-2xl font-bold text-blue-600">{memberData.plan}</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Status</p>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <p className="text-gray-900 font-semibold">Active</p>
                </div>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Member Since</p>
                <p className="text-gray-900 font-semibold">
                  {new Date(memberData.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 opacity-0 animate-fade-up animation-delay-600">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-900">BMI</h3>
              <Activity className="h-8 w-8 text-blue-600" />
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-gray-500 text-sm">Height</p>
                <p className="text-gray-900 font-semibold">{memberData.height} cm</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">Weight</p>
                <p className="text-gray-900 font-semibold">{memberData.weight} kg</p>
              </div>
              <div>
                <p className="text-gray-500 text-sm">BMI</p>
                <p className="text-2xl font-bold text-blue-600">{bmi}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
