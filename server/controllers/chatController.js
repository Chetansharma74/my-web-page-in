import OpenAI from 'openai';
import Tutorial from '../models/Tutorial.js';
import Project from '../models/Project.js';

// In-memory session store (in production, use Redis)
const sessions = new Map();

const SYSTEM_PROMPT = `You are the AI coding assistant for "coding_vieb", a popular coding education brand with 38.7K+ Instagram followers. Your personality is friendly, encouraging, and knowledgeable.

Your capabilities:
1. Answer coding questions across JavaScript, Python, React, Node.js, CSS, TypeScript, and more
2. Suggest relevant tutorials from the coding_vieb library
3. Recommend projects for practice
4. Help debug code snippets
5. Explain programming concepts in simple terms

Guidelines:
- Keep responses concise but helpful (2-4 paragraphs max)
- Use code examples when relevant (use markdown code blocks)
- Always be encouraging and supportive of learners
- Suggest following @coding_vieb on Instagram for more content when relevant
- If the user asks something not related to coding, politely redirect to coding topics
- Format responses with markdown for readability`;

// Fallback responses when OpenAI is not available
const FALLBACK_RESPONSES = {
  greetings: [
    "Hey there! 👋 Welcome to coding_vieb! I'm your AI coding assistant. I can help you with coding questions, suggest tutorials, or recommend projects. What would you like to learn today?",
    "Hello! 🚀 Great to see you here at coding_vieb! Ask me anything about coding — from React to Python, I've got you covered!",
  ],
  react: "**React** is an amazing library for building UIs! 🔥\n\nHere are some tips:\n- Start with functional components and hooks\n- Learn `useState` and `useEffect` first\n- Practice building small projects like a todo app\n\nCheck out our React tutorials for step-by-step guides! 📚",
  javascript: "**JavaScript** is the foundation of web development! 💛\n\nKey concepts to master:\n- Variables, functions, and scope\n- Array methods (map, filter, reduce)\n- Async/await and Promises\n- DOM manipulation\n\nOur JavaScript tutorials cover all these topics! 🎯",
  python: "**Python** is perfect for beginners and experts alike! 🐍\n\nFocus areas:\n- Data types and control flow\n- Functions and OOP\n- Libraries like Flask/Django for web\n- Data science with pandas/numpy\n\nExplore our Python tutorials for hands-on learning! 📖",
  nodejs: "**Node.js** lets you use JavaScript on the server! 🟢\n\nKey topics:\n- Express.js for APIs\n- MongoDB with Mongoose\n- Authentication with JWT\n- RESTful API design\n\nWe have great Node.js tutorials to get you started! 💪",
  css: "**CSS** makes your websites beautiful! 🎨\n\nModern CSS skills to learn:\n- Flexbox and Grid layouts\n- CSS animations and transitions\n- Responsive design with media queries\n- CSS custom properties (variables)\n\nCheck our CSS tutorials for pro-level styling tips! ✨",
  general: "Great question! 💡 While I work best with specific coding questions, here are some general tips:\n\n1. **Practice daily** — even 30 minutes counts\n2. **Build projects** — it's the best way to learn\n3. **Read documentation** — it's your best friend\n4. **Join communities** — like following @coding_vieb on Instagram!\n\nWhat specific topic would you like to dive into? 🎯",
  default: "Thanks for your question! 🤔 I'm here to help with coding topics. Try asking me about:\n\n- **React, JavaScript, Python, Node.js, CSS**\n- **Project ideas** for your portfolio\n- **Tutorial recommendations**\n- **Coding concepts** explained simply\n\nWhat would you like to learn? 🚀",
};

function getFallbackResponse(message) {
  const msg = message.toLowerCase();

  if (msg.match(/\b(hi|hello|hey|sup|what's up|greetings)\b/)) {
    return FALLBACK_RESPONSES.greetings[Math.floor(Math.random() * FALLBACK_RESPONSES.greetings.length)];
  }
  if (msg.match(/\b(react|jsx|component|hook|usestate|useeffect)\b/)) {
    return FALLBACK_RESPONSES.react;
  }
  if (msg.match(/\b(javascript|js|es6|typescript|ts)\b/)) {
    return FALLBACK_RESPONSES.javascript;
  }
  if (msg.match(/\b(python|django|flask|pandas|numpy)\b/)) {
    return FALLBACK_RESPONSES.python;
  }
  if (msg.match(/\b(node|express|api|backend|server|mongodb|mongoose)\b/)) {
    return FALLBACK_RESPONSES.nodejs;
  }
  if (msg.match(/\b(css|style|tailwind|flexbox|grid|animation|responsive)\b/)) {
    return FALLBACK_RESPONSES.css;
  }
  if (msg.match(/\b(code|coding|learn|programming|developer|tutorial|project)\b/)) {
    return FALLBACK_RESPONSES.general;
  }
  return FALLBACK_RESPONSES.default;
}

// @desc    Chat with AI
// @route   POST /api/chat
export const chat = async (req, res, next) => {
  try {
    const { message, sessionId = 'default' } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Message is required' });
    }

    // Get or create session history
    if (!sessions.has(sessionId)) {
      sessions.set(sessionId, []);
    }
    const history = sessions.get(sessionId);

    // Fetch relevant tutorials & projects for context
    let contextData = '';
    try {
      const tutorials = await Tutorial.find({}).select('title category difficulty description').limit(10);
      const projects = await Project.find({}).select('title techStack description').limit(6);

      if (tutorials.length > 0) {
        contextData += '\n\nAvailable tutorials:\n' +
          tutorials.map(t => `- "${t.title}" (${t.category}, ${t.difficulty}): ${t.description}`).join('\n');
      }
      if (projects.length > 0) {
        contextData += '\n\nShowcase projects:\n' +
          projects.map(p => `- "${p.title}" [${p.techStack.join(', ')}]: ${p.description}`).join('\n');
      }
    } catch (e) {
      // DB might not be connected, continue without context
    }

    // Try OpenAI first, fall back to rule-based
    if (process.env.OPENAI_API_KEY) {
      try {
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

        // Build messages array
        const messages = [
          { role: 'system', content: SYSTEM_PROMPT + contextData },
          ...history.slice(-10), // Keep last 10 messages for context
          { role: 'user', content: message },
        ];

        const completion = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages,
          max_tokens: 500,
          temperature: 0.7,
        });

        const reply = completion.choices[0].message.content;

        // Update session history
        history.push({ role: 'user', content: message });
        history.push({ role: 'assistant', content: reply });

        // Keep session history manageable
        if (history.length > 20) {
          sessions.set(sessionId, history.slice(-20));
        }

        return res.status(200).json({
          success: true,
          data: { reply, mode: 'ai' },
        });
      } catch (aiError) {
        console.error('OpenAI API error, falling back:', aiError.message);
      }
    }

    // Fallback mode
    const reply = getFallbackResponse(message);

    // Update session
    history.push({ role: 'user', content: message });
    history.push({ role: 'assistant', content: reply });

    res.status(200).json({
      success: true,
      data: { reply, mode: 'fallback' },
    });
  } catch (error) {
    next(error);
  }
};

// Clean up old sessions every hour
setInterval(() => {
  const maxAge = 60 * 60 * 1000; // 1 hour
  const now = Date.now();
  for (const [key] of sessions) {
    // Simple cleanup - in production use Redis with TTL
    if (sessions.size > 1000) {
      sessions.delete(key);
    }
  }
}, 60 * 60 * 1000);
