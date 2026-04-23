import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaPlay, FaClock, FaEye, FaArrowRight } from 'react-icons/fa';
import { fetchTutorials } from '../../services/api';
import Card from '../ui/Card';
import Loader from '../ui/Loader';

const difficultyColors = {
  Beginner: 'bg-green-500/10 text-green-400 border-green-500/20',
  Intermediate: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Advanced: 'bg-red-500/10 text-red-400 border-red-500/20',
};

const FeaturedTutorials = () => {
  const [tutorials, setTutorials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchTutorials({ featured: true });
        setTutorials(res.data.data.slice(0, 4));
      } catch {
        // Use fallback data if API unavailable
        setTutorials([
          {
            _id: '1',
            title: 'Build a Modern React Dashboard from Scratch',
            description: 'Learn to create a stunning admin dashboard using React, Tailwind CSS, and Recharts.',
            category: 'React',
            difficulty: 'Intermediate',
            thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
            duration: '45 min',
            views: 15420,
            tags: ['react', 'tailwind'],
          },
          {
            _id: '2',
            title: 'Node.js REST API — Complete Guide',
            description: 'Build a production-ready REST API with Node.js, Express, and MongoDB.',
            category: 'Node.js',
            difficulty: 'Intermediate',
            thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80',
            duration: '1 hr 20 min',
            views: 23150,
            tags: ['nodejs', 'express'],
          },
          {
            _id: '3',
            title: 'Python for Beginners — Zero to Hero',
            description: 'Start your coding journey with Python! Covers variables, functions, OOP.',
            category: 'Python',
            difficulty: 'Beginner',
            thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80',
            duration: '2 hr',
            views: 45200,
            tags: ['python', 'beginner'],
          },
          {
            _id: '4',
            title: 'JavaScript ES6+ — Everything You Need',
            description: 'Master modern JavaScript features: arrow functions, destructuring, async/await.',
            category: 'JavaScript',
            difficulty: 'Intermediate',
            thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80',
            duration: '55 min',
            views: 31400,
            tags: ['javascript', 'es6'],
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const formatViews = (v) => {
    if (v >= 1000) return (v / 1000).toFixed(1) + 'K';
    return v;
  };

  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="tag mb-4 inline-block">Featured Content</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">
            Popular <span className="gradient-text">Tutorials</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            Dive into our most-watched tutorials, crafted to take you from concept to code.
          </p>
        </motion.div>

        {/* Grid */}
        {loading ? (
          <Loader text="Loading tutorials..." />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tutorials.map((tutorial, i) => (
              <Card key={tutorial._id} delay={i * 0.1} className="p-0 overflow-hidden">
                {/* Thumbnail */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={tutorial.thumbnail}
                    alt={tutorial.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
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

                {/* Info */}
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
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* View all */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            to="/tutorials"
            className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-400 font-medium transition-all group"
          >
            View All Tutorials
            <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedTutorials;
