import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Sidebar from './components/Sidebar/Sidebar';
import CustomCursor from './components/CustomCursor';
import './styles/global.css';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Menu = lazy(() => import('./pages/Menu'));
const Branches = lazy(() => import('./pages/Branches'));
const Contact = lazy(() => import('./pages/Contact'));
const Gallery = lazy(() => import('./pages/Gallery'));

function PageLoader() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 16
    }}>
      <div style={{
        width: 48,
        height: 48,
        border: '2px solid var(--color-border)',
        borderTop: '2px solid var(--color-gold)',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      <p style={{ color: 'var(--color-gold-dim)', fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'var(--font-body)' }}>
        Yükleniyor...
      </p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <div className="noise-overlay" />
      <CustomCursor />
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Suspense fallback={<PageLoader />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/branches" element={<Branches />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/images" element={<Gallery />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>
      </div>
    </>
  );
}
