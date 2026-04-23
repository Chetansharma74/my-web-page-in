import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaGithub, FaYoutube, FaTwitter, FaCode, FaReact, FaNodeJs, FaPython, FaDatabase, FaDocker } from 'react-icons/fa';
import { SiTailwindcss, SiTypescript, SiMongodb, SiNextdotjs } from 'react-icons/si';
import { HiMail, HiUser, HiChat, HiCheckCircle } from 'react-icons/hi';
import { submitContact } from '../services/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const skills = [
  { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
  { name: 'Node.js', icon: <FaNodeJs />, color: 'text-green-500' },
  { name: 'Python', icon: <FaPython />, color: 'text-yellow-400' },
  { name: 'TypeScript', icon: <SiTypescript />, color: 'text-blue-500' },
  { name: 'MongoDB', icon: <SiMongodb />, color: 'text-emerald-500' },
  { name: 'Tailwind', icon: <SiTailwindcss />, color: 'text-cyan-400' },
  { name: 'Next.js', icon: <SiNextdotjs />, color: 'text-white' },
  { name: 'Docker', icon: <FaDocker />, color: 'text-blue-400' },
];

const socials = [
  { icon: <FaInstagram />, href: 'https://instagram.com/coding_vieb', label: 'Instagram', followers: '38.7K', color: 'from-pink-500 to-purple-500' },
  { icon: <FaGithub />, href: 'https://github.com/coding-vieb', label: 'GitHub', followers: '2.5K', color: 'from-gray-500 to-gray-700' },
  { icon: <FaYoutube />, href: 'https://youtube.com/@coding_vieb', label: 'YouTube', followers: '15K', color: 'from-red-500 to-red-700' },
  { icon: <FaTwitter />, href: 'https://twitter.com/coding_vieb', label: 'Twitter', followers: '8K', color: 'from-blue-400 to-blue-600' },
];

const AboutPage = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await submitContact(form);
      setStatus({ type: 'success', message: res.data.message });
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err.response?.data?.message || 'Failed to send message. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="tag mb-4 inline-block">👋 About Us</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3">
            The <span className="gradient-text">coding_vieb</span> Story
          </h1>
        </motion.div>

        {/* About section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-primary-500 to-neon-purple flex items-center justify-center">
                  <FaCode className="text-white text-xl" />
                </div>
                <div>
                  <h2 className="text-white font-bold text-xl">coding_vieb</h2>
                  <p className="text-primary-500 text-sm">Empowering developers since 2022</p>
                </div>
              </div>
              <p className="text-gray-400 leading-relaxed mb-4">
                What started as a passion for sharing coding knowledge on Instagram has grown into a
                community of <span className="text-primary-500 font-semibold">38,700+ developers</span>.
                At coding_vieb, we believe that learning to code should be accessible, practical, and fun.
              </p>
              <p className="text-gray-400 leading-relaxed mb-4">
                Every tutorial we create is designed to bridge the gap between theory and real-world
                application. We don't just teach syntax — we build real projects, solve real problems,
                and help you think like a developer.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Our mission is simple: <span className="text-white font-semibold">Help 1 million people
                learn to code</span> through high-quality, beginner-friendly content that doesn't
                cut corners.
              </p>
            </div>
          </motion.div>

          {/* Social Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h3 className="text-white font-semibold text-lg mb-4">Connect With Us</h3>
            <div className="grid grid-cols-2 gap-4">
              {socials.map((social, i) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                >
                  <Card delay={i * 0.1} className="text-center">
                    <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r ${social.color} flex items-center justify-center text-white text-xl group-hover:scale-110 transition-transform`}>
                      {social.icon}
                    </div>
                    <p className="text-white font-bold text-lg">{social.followers}</p>
                    <p className="text-gray-500 text-sm">{social.label}</p>
                  </Card>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            Technologies We <span className="gradient-text">Teach</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {skills.map((skill, i) => (
              <Card key={skill.name} delay={i * 0.05} className="text-center group">
                <div className={`text-3xl ${skill.color} mb-3 group-hover:scale-125 transition-transform duration-300 flex justify-center`}>
                  {skill.icon}
                </div>
                <p className="text-white font-medium text-sm">{skill.name}</p>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-4">
              Get in <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-gray-400 text-center mb-8">
              Have a question, suggestion, or collaboration idea? We'd love to hear from you.
            </p>

            <div className="glass-card">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-gray-400 text-sm mb-2">Name</label>
                  <div className="relative">
                    <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      required
                      className="input-field pl-11"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-gray-400 text-sm mb-2">Email</label>
                  <div className="relative">
                    <HiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      required
                      className="input-field pl-11"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-gray-400 text-sm mb-2">Message</label>
                  <div className="relative">
                    <HiChat className="absolute left-4 top-4 text-gray-500" />
                    <textarea
                      id="contact-message"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Your message..."
                      required
                      rows={5}
                      className="input-field pl-11 resize-none"
                    />
                  </div>
                </div>

                <Button type="submit" variant="primary" className="w-full" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </Button>
              </form>

              {status.message && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 flex items-center justify-center gap-2 text-sm ${
                    status.type === 'success' ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {status.type === 'success' && <HiCheckCircle />}
                  {status.message}
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
};

export default AboutPage;
