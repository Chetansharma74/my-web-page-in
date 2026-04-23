import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaInstagram, FaCode, FaUsers, FaVideo } from 'react-icons/fa';

const statsData = [
  { icon: <FaInstagram />, value: 38700, suffix: '+', label: 'Instagram Followers', color: 'from-pink-500 to-purple-500' },
  { icon: <FaCode />, value: 50, suffix: '+', label: 'Tutorials Published', color: 'from-primary-500 to-blue-500' },
  { icon: <FaUsers />, value: 10000, suffix: '+', label: 'Students Helped', color: 'from-green-500 to-emerald-500' },
  { icon: <FaVideo />, value: 100, suffix: '+', label: 'Hours of Content', color: 'from-amber-500 to-orange-500' },
];

const AnimatedCounter = ({ value, suffix, inView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  const formatNumber = (num) => {
    if (num >= 1000) return (num / 1000).toFixed(num >= 10000 ? 1 : 1) + 'K';
    return num.toString();
  };

  return (
    <span className="text-3xl sm:text-4xl font-bold text-white">
      {formatNumber(count)}{suffix}
    </span>
  );
};

const Stats = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card text-center group"
            >
              <div className={`w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center text-white text-xl opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300`}>
                {stat.icon}
              </div>
              <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={inView} />
              <p className="text-gray-500 text-sm mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
