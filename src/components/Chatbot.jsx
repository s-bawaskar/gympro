import { useState, useEffect, useRef } from 'react';
import { Send, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => crypto.randomUUID());
  const [user, setUser] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        loadChatHistory(user.id);
      } else {
        setMessages([
          { role: 'assistant', content: 'Hello! I am your AI fitness trainer. How can I help you today?', id: 'initial' }
        ]);
      }
    };
    getUser();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadChatHistory = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: true });

      if (error) throw error;

      if (data && data.length > 0) {
        const formattedMessages = data.map(msg => ({
          role: msg.is_user ? 'user' : 'assistant',
          content: msg.message,
          id: msg.id
        }));
        setMessages(formattedMessages);
      } else {
        const welcomeMessage = {
          role: 'assistant',
          content: 'Hello! I am your AI fitness trainer. How can I help you today?',
          id: 'initial'
        };
        setMessages([welcomeMessage]);
      }
    } catch (error) {
      console.error('Error loading chat history:', error);
      setMessages([
        { role: 'assistant', content: 'Hello! I am your AI fitness trainer. How can I help you today?', id: 'initial' }
      ]);
    }
  };

  const saveChatMessage = async (message, isUser) => {
    if (!user) return;

    try {
      await supabase
        .from('chat_messages')
        .insert({
          user_id: user.id,
          message: message,
          is_user: isUser,
          session_id: sessionId
        });
    } catch (error) {
      console.error('Error saving message:', error);
    }
  };

  const getAIResponse = async (message) => {
    const responses = {
      weight: "For weight loss, focus on a calorie deficit with regular cardio and strength training. Aim for 3-5 sessions per week.",
      muscle: "To build muscle, prioritize progressive overload with weights, consume adequate protein (1.6-2.2g per kg), and get 7-9 hours of sleep.",
      diet: "A balanced diet should include lean proteins, complex carbs, healthy fats, and plenty of vegetables. Stay hydrated with 2-3 liters of water daily.",
      cardio: "Mix steady-state cardio with HIIT for best results. Start with 20-30 minutes 3x per week and gradually increase.",
      default: "I'm here to help with fitness advice! Ask me about workout routines, diet plans, weight loss, muscle building, or general fitness tips."
    };

    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('weight') || lowerMessage.includes('lose') || lowerMessage.includes('fat')) {
      return responses.weight;
    } else if (lowerMessage.includes('muscle') || lowerMessage.includes('gain') || lowerMessage.includes('bulk')) {
      return responses.muscle;
    } else if (lowerMessage.includes('diet') || lowerMessage.includes('food') || lowerMessage.includes('eat')) {
      return responses.diet;
    } else if (lowerMessage.includes('cardio') || lowerMessage.includes('running') || lowerMessage.includes('endurance')) {
      return responses.cardio;
    }

    return responses.default;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input, id: crypto.randomUUID() };
    setMessages(prev => [...prev, userMessage]);
    await saveChatMessage(input, true);
    setInput('');
    setLoading(true);

    try {
      const response = await getAIResponse(input);
      const assistantMessage = { role: 'assistant', content: response, id: crypto.randomUUID() };
      setMessages(prev => [...prev, assistantMessage]);
      await saveChatMessage(response, false);
    } catch (error) {
      const errorMessage = { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.', id: crypto.randomUUID() };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = async () => {
    if (!user) return;

    if (window.confirm('Are you sure you want to clear all chat history?')) {
      try {
        await supabase
          .from('chat_messages')
          .delete()
          .eq('user_id', user.id);

        const welcomeMessage = {
          role: 'assistant',
          content: 'Hello! I am your AI fitness trainer. How can I help you today?',
          id: 'initial'
        };
        setMessages([welcomeMessage]);
      } catch (error) {
        console.error('Error clearing chat history:', error);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-2xl border border-gray-200 shadow-lg">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 rounded-t-2xl">
        <h2 className="text-xl font-bold text-white">AI Fitness Trainer</h2>
        {user && (
          <button
            onClick={handleClearHistory}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            title="Clear chat history"
          >
            <Trash2 className="h-5 w-5 text-white" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[70%] rounded-lg p-4 ${
                message.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-900 rounded-lg p-4">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-gray-200 p-4">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me about workouts, diet, or fitness tips..."
            className="flex-1 bg-gray-50 text-gray-900 rounded-lg px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
