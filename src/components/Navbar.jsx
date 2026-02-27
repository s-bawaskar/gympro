import { Link, useNavigate } from 'react-router-dom';
import { Dumbbell, LogOut } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-2">
            <Dumbbell className="h-8 w-8 text-blue-600" />
            <span className="text-3xl font-bold text-gray-900">
              FitAI
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium">
              Home
            </Link>
            <Link to="/plans" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium">
              Plans
            </Link>
            <Link to="/trainers" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium">
              Trainers
            </Link>
            <Link to="/bmi" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium">
              BMI Calculator
            </Link>
            <Link to="/dashboard" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium">
              Dashboard
            </Link>

            {user ? (
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-all duration-300 font-medium"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-300 hover:scale-105 font-medium shadow-sm"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
