import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa';
import { fetchProjects } from '../services/api';
import Card from '../components/ui/Card';
import Loader from '../components/ui/Loader';

const techColors = {
  'React': 'bg-blue-500/10 text-blue-400',
  'Node.js': 'bg-green-500/10 text-green-400',
  'MongoDB': 'bg-emerald-500/10 text-emerald-400',
  'Next.js': 'bg-white/10 text-white',
  'Python': 'bg-yellow-500/10 text-yellow-400',
  'Tailwind CSS': 'bg-cyan-500/10 text-cyan-400',
  'OpenAI': 'bg-purple-500/10 text-purple-400',
  'Socket.io': 'bg-gray-500/10 text-gray-300',
  'Stripe': 'bg-indigo-500/10 text-indigo-400',
  'JWT': 'bg-orange-500/10 text-orange-400',
};

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchProjects();
        setProjects(res.data.data);
      } catch {
        setProjects([
          {
            _id: '1', title: 'AI Code Editor', description: 'A VS Code-inspired browser-based code editor with AI-powered autocomplete and syntax highlighting for 20+ languages.',
            techStack: ['React', 'Node.js', 'OpenAI', 'WebSocket'], liveUrl: '#', githubUrl: '#',
            thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80', featured: true, category: 'AI Tool',
          },
          {
            _id: '2', title: 'DevConnect — Social Platform', description: 'A full-stack social platform for developers with profiles, real-time messaging, and project showcasing.',
            techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io'], liveUrl: '#', githubUrl: '#',
            thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80', featured: true, category: 'Web App',
          },
          {
            _id: '3', title: 'CryptoTracker Dashboard', description: 'Real-time cryptocurrency tracking with live price charts, portfolio management, and price alerts.',
            techStack: ['React', 'Tailwind CSS'], liveUrl: '#', githubUrl: '#',
            thumbnail: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80', featured: true, category: 'Dashboard',
          },
          {
            _id: '4', title: 'TaskFlow — Project Manager', description: 'A Trello-inspired project management tool with drag-and-drop boards and team collaboration.',
            techStack: ['React', 'Node.js', 'MongoDB'], liveUrl: '#', githubUrl: '#',
            thumbnail: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&q=80', featured: false, category: 'Productivity',
          },
          {
            _id: '5', title: 'Weather & Climate App', description: 'Beautiful weather app with 7-day forecasts, interactive maps, and location-based auto-detection.',
            techStack: ['React', 'Tailwind CSS'], liveUrl: '#', githubUrl: '#',
            thumbnail: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&q=80', featured: false, category: 'Web App',
          },
          {
            _id: '6', title: 'E-Commerce Starter Kit', description: 'Production-ready e-commerce template with product catalog, Stripe payments, and admin dashboard.',
            techStack: ['Next.js', 'Stripe', 'MongoDB', 'Tailwind CSS'], liveUrl: '#', githubUrl: '#',
            thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80', featured: true, category: 'E-Commerce',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <main className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="tag mb-4 inline-block">🚀 Portfolio</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
            Project <span className="gradient-text">Showcase</span>
          </h1>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Real-world projects built to teach, inspire, and demonstrate modern development practices.
          </p>
        </motion.div>

        {/* Grid */}
        {loading ? (
          <Loader text="Loading projects..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <Card key={project._id} delay={i * 0.1} className="p-0 overflow-hidden group">
                {/* Thumbnail */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent" />

                  {project.featured && (
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-amber-500/20 text-amber-400 border border-amber-500/30">
                        <FaStar className="text-xs" /> Featured
                      </span>
                    </div>
                  )}

                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-dark-900/60 text-gray-300 backdrop-blur-sm border border-white/10">
                      {project.category}
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-dark-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-xl bg-primary-500 flex items-center justify-center text-dark-900 hover:scale-110 transition-transform"
                        aria-label="Live demo"
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:scale-110 transition-all"
                        aria-label="GitHub repo"
                      >
                        <FaGithub className="text-xl" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-white font-semibold text-lg mb-2">{project.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium ${techColors[tech] || 'bg-white/5 text-gray-400'}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default ProjectsPage;
