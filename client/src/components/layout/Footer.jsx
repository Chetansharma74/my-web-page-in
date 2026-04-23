import { Link } from 'react-router-dom';
import { FaInstagram, FaGithub, FaYoutube, FaTwitter, FaCode, FaHeart } from 'react-icons/fa';
import { HiMail } from 'react-icons/hi';

const footerLinks = {
  explore: [
    { name: 'Tutorials', path: '/tutorials' },
    { name: 'Projects', path: '/projects' },
    { name: 'About', path: '/about' },
  ],
  categories: [
    { name: 'React', path: '/tutorials?category=React' },
    { name: 'Node.js', path: '/tutorials?category=Node.js' },
    { name: 'Python', path: '/tutorials?category=Python' },
    { name: 'JavaScript', path: '/tutorials?category=JavaScript' },
  ],
};

const socials = [
  { icon: <FaInstagram />, href: 'https://instagram.com/coding_vieb', label: 'Instagram', color: 'hover:text-pink-500' },
  { icon: <FaGithub />, href: 'https://github.com/coding-vieb', label: 'GitHub', color: 'hover:text-white' },
  { icon: <FaYoutube />, href: 'https://youtube.com/@coding_vieb', label: 'YouTube', color: 'hover:text-red-500' },
  { icon: <FaTwitter />, href: 'https://twitter.com/coding_vieb', label: 'Twitter', color: 'hover:text-blue-400' },
];

const Footer = () => {
  return (
    <footer className="relative border-t border-white/5 bg-dark-900">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-neon-purple flex items-center justify-center">
                <FaCode className="text-white text-lg" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-white">coding</span>
                <span className="text-primary-500">_vieb</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
              Empowering 38.7K+ developers with modern coding tutorials, real-world projects, and AI-powered learning.
            </p>
            <div className="flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-500 ${social.color} transition-all duration-300 hover:bg-white/10 hover:scale-110`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Explore</h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-500 text-sm hover:text-primary-500 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Categories</h3>
            <ul className="space-y-3">
              {footerLinks.categories.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-500 text-sm hover:text-primary-500 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Get in Touch</h3>
            <div className="space-y-3">
              <a
                href="mailto:hello@codingvieb.com"
                className="flex items-center gap-2 text-gray-500 text-sm hover:text-primary-500 transition-colors"
              >
                <HiMail className="text-lg" />
                hello@codingvieb.com
              </a>
              <a
                href="https://instagram.com/coding_vieb"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-500 text-sm hover:text-pink-500 transition-colors"
              >
                <FaInstagram className="text-lg" />
                @coding_vieb
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} coding_vieb. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm flex items-center gap-1">
            Made with <FaHeart className="text-red-500 text-xs" /> for the dev community
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
