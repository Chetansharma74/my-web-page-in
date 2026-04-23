import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaEye, FaSearch, FaFilter } from 'react-icons/fa';
import { fetchTutorials } from '../services/api';
import Card from '../components/ui/Card';
import Loader from '../components/ui/Loader';

const categories = ['All', 'React', 'Node.js', 'Python', 'JavaScript', 'CSS', 'TypeScript', 'Database', 'DevOps'];
const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const difficultyColors = {
  Beginner: 'bg-green-500/10 text-green-400 border-green-500/20',
  Intermediate: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Advanced: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const TutorialsPage = () => {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDifficulty, setActiveDifficulty] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const params = {};
        if (activeCategory !== 'All') params.category = activeCategory;
        if (activeDifficulty !== 'All') params.difficulty = activeDifficulty;
        if (searchTerm) params.search = searchTerm;

        const res = await fetchTutorials(params);
        setTutorials(res.data.data);
      } catch {
        // Fallback data
        setTutorials([
          {
            _id: '1', title: 'Build a Modern React Dashboard', description: 'Create a stunning admin dashboard using React and Tailwind CSS.', category: 'React', difficulty: 'Intermediate',
            thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80', duration: '45 min', views: 15420, tags: ['react', 'tailwind'],
          },
          {
            _id: '2', title: 'Node.js REST API — Complete Guide', description: 'Build a production-ready REST API with Node.js, Express, and MongoDB.', category: 'Node.js', difficulty: 'Intermediate',
            thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80', duration: '1 hr 20 min', views: 23150, tags: ['nodejs', 'express'],
          },
          {
            _id: '3', title: 'Python for Beginners — Zero to Hero', description: 'Start your coding journey with Python! Covers everything from basics to OOP.', category: 'Python', difficulty: 'Beginner',
            thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80', duration: '2 hr', views: 45200, tags: ['python'],
          },
          {
            _id: '4', title: 'Master CSS Grid & Flexbox', description: 'Stop struggling with layouts! Deep dive with 10 real-world examples.', category: 'CSS', difficulty: 'Beginner',
            thumbnail: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80', duration: '35 min', views: 18900, tags: ['css', 'flexbox', 'grid'],
          },
          {
            _id: '5', title: 'JavaScript ES6+ — Everything You Need', description: 'Master modern JavaScript features: arrow functions, async/await, and more.', category: 'JavaScript', difficulty: 'Intermediate',
            thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80', duration: '55 min', views: 31400, tags: ['javascript', 'es6'],
          },
          {
            _id: '6', title: 'TypeScript Crash Course for React Devs', description: 'Learn TypeScript by converting a real React project.', category: 'TypeScript', difficulty: 'Intermediate',
            thumbnail: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80', duration: '40 min', views: 12800, tags: ['typescript'],
          },
          {
            _id: '7', title: 'MongoDB & Mongoose Masterclass', description: 'Database design, CRUD, aggregation pipelines, and modeling patterns.', category: 'Database', difficulty: 'Intermediate',
            thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80', duration: '1 hr 10 min', views: 9750, tags: ['mongodb', 'database'],
          },
          {
            _id: '8', title: 'Deploy Like a Pro — CI/CD', description: 'Automate deployments with GitHub Actions, Docker, and cloud platforms.', category: 'DevOps', difficulty: 'Advanced',
            thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&q=80', duration: '50 min', views: 7600, tags: ['devops', 'cicd'],
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [activeCategory, activeDifficulty, searchTerm]);

  const formatViews = (v) => (v >= 1000 ? (v / 1000).toFixed(1) + 'K' : v);

  return (
    <main className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="tag mb-4 inline-block">📚 Learn & Grow</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
            Coding <span className="gradient-text">Tutorials</span>
          </h1>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Explore our library of in-depth tutorials. From beginner basics to advanced concepts.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-lg mx-auto mb-8"
        >
          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search tutorials..."
              className="input-field pl-11"
              id="tutorial-search"
            />
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-10 space-y-4"
        >
          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-primary-500 text-dark-900'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Difficulty filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {difficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => setActiveDifficulty(diff)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 border ${
                  activeDifficulty === diff
                    ? 'border-primary-500 text-primary-500 bg-primary-500/10'
                    : 'border-white/10 text-gray-500 hover:border-white/20 hover:text-gray-300'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        {loading ? (
          <Loader text="Loading tutorials..." />
        ) : tutorials.length === 0 ? (
          <div className="text-center py-20">
            <FaFilter className="text-4xl text-gray-600 mx-auto mb-4" />
            <h3 className="text-white text-lg font-semibold mb-2">No tutorials found</h3>
            <p className="text-gray-500">Try adjusting your filters or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {tutorials.map((tutorial, i) => (
              <Card key={tutorial._id} delay={i * 0.05} className="p-0 overflow-hidden group">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={tutorial.thumbnail}
                    alt={tutorial.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${difficultyColors[tutorial.difficulty]}`}>
                      {tutorial.difficulty}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-white/80 text-xs bg-black/40 px-2 py-1 rounded-lg backdrop-blur-sm">
                    <FaClock className="text-primary-500" />
                    {tutorial.duration}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="tag text-xs">{tutorial.category}</span>
                    <span className="flex items-center gap-1 text-gray-500 text-xs">
                      <FaEye /> {formatViews(tutorial.views)}
                    </span>
                  </div>
                  <h3 className="text-white font-semibold text-sm leading-snug mb-2 line-clamp-2">
                    {tutorial.title}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                    {tutorial.description}
                  </p>
                  {tutorial.tags && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {tutorial.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-md"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default TutorialsPage;
