import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CareerTimeline from './components/CareerTimeline';
import ExperienceEducation from './components/ExperienceEducation';
import Certifications from './components/Certifications';
import Skills from './components/Skills';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Resume from './components/Resume';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
      <div className="min-h-screen bg-white overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <About />
          <CareerTimeline />
          <ExperienceEducation />
          <Certifications />
          <Skills />
          <Gallery />
          <Resume />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
