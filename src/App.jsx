import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Plans from './pages/Plans';
import Join from './pages/Join';
import Trainers from './pages/Trainers';
import BMI from './pages/BMI';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PaymentSuccess from './pages/PaymentSuccess';
import AITrainer from './pages/AITrainer';
import FloatingChatbot from './components/FloatingChatbot';

function App() {
  return (
    <Router>
      <div className="page-transition">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/join" element={<Join />} />
          <Route path="/trainers" element={<Trainers />} />
          <Route path="/bmi" element={<BMI />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/ai-trainer" element={<AITrainer />} />
        </Routes>
        <FloatingChatbot />
      </div>
    </Router>
  );
}

export default App;
