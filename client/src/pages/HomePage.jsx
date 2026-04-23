import Hero from '../components/home/Hero';
import Stats from '../components/home/Stats';
import FeaturedTutorials from '../components/home/FeaturedTutorials';
import Newsletter from '../components/home/Newsletter';

const HomePage = () => {
  return (
    <main>
      <Hero />
      <Stats />
      <FeaturedTutorials />
      <Newsletter />
    </main>
  );
};

export default HomePage;
