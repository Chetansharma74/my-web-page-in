import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-router-dom';
import { FaInstagram, FaPlay, FaArrowRight } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';
import Button from '../ui/Button';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 animated-gradient" />
      <div className="absolute inset-0 bg-hero-pattern" />
      <div className="absolute inset-0 dot-pattern opacity-30" />

      {/* Glowing orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 mb-8"
        >
          <HiSparkles className="text-primary-500" />
          <span className="text-primary-400 text-sm font-medium">38.7K+ Developers & Growing</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
        >
          <span className="text-white">Learn to Code.</span>
          <br />
          <span className="gradient-text">
            <TypeAnimation
              sequence={[
                'Build Projects.',
                2000,
                'Get Hired.',
                2000,
                'Create Impact.',
                2000,
                'Ship Fast.',
                2000,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
            />
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Master modern web development with hands-on tutorials, real-world projects,
          and an AI-powered assistant. Join the{' '}
          <span className="text-primary-500 font-semibold">coding_vieb</span> community.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/tutorials">
            <Button variant="primary" size="lg" icon={<FaPlay className="text-sm" />}>
              Start Learning
            </Button>
          </Link>

          <a
            href="https://instagram.com/coding_vieb"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="lg" icon={<FaInstagram />}>
              Follow @coding_vieb
            </Button>
          </a>
        </motion.div>

        {/* Floating code block decoration */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 max-w-lg mx-auto"
        >
          <div className="code-block p-4 sm:p-6 text-left relative overflow-hidden">
            {/* Window dots */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-gray-600 text-xs font-mono">welcome.js</span>
            </div>
            <pre className="text-xs sm:text-sm font-mono leading-relaxed">
              <code>
                <span className="text-purple-400">const</span>{' '}
                <span className="text-blue-300">developer</span>{' '}
                <span className="text-white">=</span> {'{\n'}
                {'  '}<span className="text-green-400">name</span>
                <span className="text-white">:</span>{' '}
                <span className="text-amber-300">"You"</span>
                <span className="text-white">,</span>{'\n'}
                {'  '}<span className="text-green-400">skills</span>
                <span className="text-white">:</span>{' '}
                <span className="text-white">[</span>
                <span className="text-amber-300">"React"</span>
                <span className="text-white">,</span>{' '}
                <span className="text-amber-300">"Node"</span>
                <span className="text-white">,</span>{' '}
                <span className="text-amber-300">"AI"</span>
                <span className="text-white">],</span>{'\n'}
                {'  '}<span className="text-green-400">level</span>
                <span className="text-white">:</span>{' '}
                <span className="text-amber-300">"🚀 Unstoppable"</span>{'\n'}
                <span className="text-white">{'};'}</span>
              </code>
            </pre>
            {/* Glow effect */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary-500/20 rounded-full blur-2xl" />
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-12"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-gray-600"
          >
            <span className="text-xs">Scroll to explore</span>
            <FaArrowRight className="rotate-90 text-sm" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
