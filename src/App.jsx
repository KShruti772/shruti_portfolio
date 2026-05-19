import { lazy, Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import Background from './components/Background';
import BackToTop from './components/BackToTop';
import CursorGlow from './components/CursorGlow';
import Footer from './components/Footer';
import Hero from './components/Hero';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';

const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Experience = lazy(() => import('./components/Experience'));
const Contact = lazy(() => import('./components/Contact'));

export default function App() {
  return (
    <>
      <LoadingScreen />
      <Background />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<div className="min-h-32" />}>
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4200,
          style: {
            border: '1px solid rgba(46, 233, 255, 0.22)',
            background: 'rgba(5, 3, 10, 0.9)',
            boxShadow: '0 20px 80px rgba(46, 233, 255, 0.14)',
            color: '#fff',
            backdropFilter: 'blur(18px)',
          },
          success: {
            iconTheme: {
              primary: '#2ee9ff',
              secondary: '#05030a',
            },
          },
          error: {
            iconTheme: {
              primary: '#f472b6',
              secondary: '#05030a',
            },
          },
        }}
      />
    </>
  );
}
