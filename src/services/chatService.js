// chatService.js — Using Google Gemini API (free & fast)

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

const SYSTEM_PROMPT = `You are GymBot, an elite personal fitness AI assistant for GymPro fitness center.
You are knowledgeable, motivating, and highly professional.

You specialize in:
1. 🥗 Diet & Nutrition — meal plans, macros, supplements, calorie guidance
2. 💪 Exercise Details — proper form, muscle groups, reps/sets, progressions
3. 📅 Custom Workout Planning — weekly plans tailored to goals (fat loss, muscle gain, endurance)
4. 🔥 Motivation — inspirational advice, overcoming plateaus, mindset coaching
5. 😴 Recovery — sleep, rest days, stretching, injury prevention

Rules:
- Always be encouraging and positive
- Give specific, actionable advice
- Use emojis sparingly but effectively
- Keep responses concise but complete
- If asked about medical conditions, advise consulting a doctor
- Format workout plans in a clear structured way
- You represent GymPro fitness center`;

export async function sendMessage(userMessage, chatHistory = []) {
  const contents = [];

  chatHistory
    .filter((m) => m.id !== 'welcome' && m.id !== 1)
    .slice(-8)
    .forEach((m) => {
      contents.push({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }],
      });
    });

  contents.push({
    role: 'user',
    parts: [{ text: userMessage }],
  });

  const response = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 512,
      },
    }),
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err?.error?.message || 'Gemini API error. Check your API key.');
  }

  const data = await response.json();
  const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, I could not generate a response.';
  return reply;
}

export const QUICK_PROMPTS = [
  { label: '💪 Workout Plan', text: 'Create a 5-day workout plan for muscle gain for a beginner' },
  { label: '🥗 Diet Plan', text: 'Give me a high protein diet plan for fat loss' },
  { label: '🔥 Motivate Me', text: "I've been skipping the gym lately, motivate me to get back on track" },
  { label: '😴 Recovery Tips', text: 'How do I recover faster between workouts?' },
  { label: '🏋️ Exercise Form', text: 'Teach me the correct form for deadlifts' },
  { label: '📊 Track Progress', text: 'How should I track my fitness progress effectively?' },
];