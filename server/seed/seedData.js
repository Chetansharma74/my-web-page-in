import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Tutorial from '../models/Tutorial.js';
import Project from '../models/Project.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, '..', '.env') });

const tutorials = [
  {
    title: 'Build a Modern React Dashboard from Scratch',
    description: 'Learn to create a stunning admin dashboard using React, Tailwind CSS, and Recharts. We cover component architecture, state management with hooks, responsive layouts, and data visualization.',
    category: 'React',
    difficulty: 'Intermediate',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    videoUrl: 'https://youtube.com/watch?v=example1',
    duration: '45 min',
    tags: ['react', 'tailwind', 'dashboard', 'hooks'],
    views: 15420,
    featured: true,
  },
  {
    title: 'Node.js REST API — Complete Guide',
    description: 'Build a production-ready REST API with Node.js, Express, and MongoDB. Learn routing, middleware, authentication with JWT, error handling, and deployment best practices.',
    category: 'Node.js',
    difficulty: 'Intermediate',
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80',
    videoUrl: 'https://youtube.com/watch?v=example2',
    duration: '1 hr 20 min',
    tags: ['nodejs', 'express', 'mongodb', 'api', 'jwt'],
    views: 23150,
    featured: true,
  },
  {
    title: 'Python for Beginners — Zero to Hero',
    description: 'Start your coding journey with Python! This beginner-friendly tutorial covers variables, data types, control flow, functions, OOP basics, and your first project — a task manager CLI app.',
    category: 'Python',
    difficulty: 'Beginner',
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80',
    videoUrl: 'https://youtube.com/watch?v=example3',
    duration: '2 hr',
    tags: ['python', 'beginner', 'programming', 'oop'],
    views: 45200,
    featured: true,
  },
  {
    title: 'Master CSS Grid & Flexbox Layouts',
    description: 'Stop struggling with CSS layouts! Deep dive into Flexbox and Grid with 10 real-world examples. Build complex responsive layouts that look amazing on every device.',
    category: 'CSS',
    difficulty: 'Beginner',
    thumbnail: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80',
    videoUrl: 'https://youtube.com/watch?v=example4',
    duration: '35 min',
    tags: ['css', 'flexbox', 'grid', 'responsive', 'layout'],
    views: 18900,
    featured: false,
  },
  {
    title: 'JavaScript ES6+ — Everything You Need to Know',
    description: 'Master modern JavaScript features: arrow functions, destructuring, spread/rest operators, template literals, modules, Promises, async/await, and optional chaining.',
    category: 'JavaScript',
    difficulty: 'Intermediate',
    thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80',
    videoUrl: 'https://youtube.com/watch?v=example5',
    duration: '55 min',
    tags: ['javascript', 'es6', 'modern', 'async'],
    views: 31400,
    featured: true,
  },
  {
    title: 'TypeScript Crash Course for React Devs',
    description: 'Already know React? Learn TypeScript by converting a real React project. Covers types, interfaces, generics, type guards, and best practices for type-safe React components.',
    category: 'TypeScript',
    difficulty: 'Intermediate',
    thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80',
    videoUrl: 'https://youtube.com/watch?v=example6',
    duration: '40 min',
    tags: ['typescript', 'react', 'types', 'generics'],
    views: 12800,
    featured: false,
  },
  {
    title: 'MongoDB & Mongoose — Database Masterclass',
    description: 'Learn MongoDB from modeling to queries. Cover CRUD operations, schema design, indexing, aggregation pipelines, population, and real-world data modeling patterns.',
    category: 'Database',
    difficulty: 'Intermediate',
    thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80',
    videoUrl: 'https://youtube.com/watch?v=example7',
    duration: '1 hr 10 min',
    tags: ['mongodb', 'mongoose', 'database', 'schema'],
    views: 9750,
    featured: false,
  },
  {
    title: 'Deploy Like a Pro — CI/CD with GitHub Actions',
    description: 'Automate your deployments! Set up continuous integration and deployment with GitHub Actions, Docker, and cloud platforms. Includes Vercel, Render, and AWS examples.',
    category: 'DevOps',
    difficulty: 'Advanced',
    thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&q=80',
    videoUrl: 'https://youtube.com/watch?v=example8',
    duration: '50 min',
    tags: ['devops', 'cicd', 'github-actions', 'docker', 'deployment'],
    views: 7600,
    featured: false,
  },
];

const projects = [
  {
    title: 'AI Code Editor',
    description: 'A VS Code-inspired browser-based code editor with AI-powered autocomplete, syntax highlighting for 20+ languages, and real-time collaboration features.',
    techStack: ['React', 'Node.js', 'OpenAI', 'WebSocket', 'Monaco Editor'],
    liveUrl: 'https://ai-editor-demo.vercel.app',
    githubUrl: 'https://github.com/coding-vieb/ai-code-editor',
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    featured: true,
    category: 'AI Tool',
  },
  {
    title: 'DevConnect — Social Platform',
    description: 'A full-stack social platform for developers. Features include profile creation, posting, real-time messaging, project showcasing, and a job board.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'JWT'],
    liveUrl: 'https://devconnect-demo.vercel.app',
    githubUrl: 'https://github.com/coding-vieb/devconnect',
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
    featured: true,
    category: 'Web App',
  },
  {
    title: 'CryptoTracker Dashboard',
    description: 'Real-time cryptocurrency tracking dashboard with live price charts, portfolio management, price alerts, and news aggregation from multiple APIs.',
    techStack: ['React', 'Chart.js', 'CoinGecko API', 'Tailwind CSS'],
    liveUrl: 'https://crypto-tracker-demo.vercel.app',
    githubUrl: 'https://github.com/coding-vieb/crypto-tracker',
    thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
    featured: true,
    category: 'Dashboard',
  },
  {
    title: 'TaskFlow — Project Manager',
    description: 'A Trello-inspired project management tool with drag-and-drop boards, team collaboration, task assignments, deadlines, and progress analytics.',
    techStack: ['React', 'Node.js', 'MongoDB', 'DnD Kit', 'Recharts'],
    liveUrl: 'https://taskflow-demo.vercel.app',
    githubUrl: 'https://github.com/coding-vieb/taskflow',
    thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80',
    featured: false,
    category: 'Productivity',
  },
  {
    title: 'Weather & Climate App',
    description: 'Beautiful weather application with 7-day forecasts, interactive maps, air quality index, weather alerts, and location-based auto-detection.',
    techStack: ['React', 'OpenWeather API', 'Mapbox', 'Framer Motion'],
    liveUrl: 'https://weather-app-demo.vercel.app',
    githubUrl: 'https://github.com/coding-vieb/weather-app',
    thumbnail: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&q=80',
    featured: false,
    category: 'Web App',
  },
  {
    title: 'E-Commerce Starter Kit',
    description: 'Production-ready e-commerce template with product catalog, shopping cart, Stripe payment integration, order management, and admin dashboard.',
    techStack: ['Next.js', 'Stripe', 'MongoDB', 'Tailwind CSS', 'Cloudinary'],
    liveUrl: 'https://ecommerce-demo.vercel.app',
    githubUrl: 'https://github.com/coding-vieb/ecommerce-kit',
    thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    featured: true,
    category: 'E-Commerce',
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Tutorial.deleteMany({});
    await Project.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Insert seed data
    await Tutorial.insertMany(tutorials);
    await Project.insertMany(projects);
    console.log('✅ Seed data inserted successfully!');
    console.log(`   📚 ${tutorials.length} tutorials`);
    console.log(`   🚀 ${projects.length} projects`);

    await mongoose.connection.close();
    console.log('👋 Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();
