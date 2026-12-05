import React, { useCallback, useEffect, useState } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import BlockchainPrismShowcase from './components/BlockchainPrismShowcase';
import About from './components/About';
import Perks from './components/Perks';
import Events from './components/Events';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import NoiseOverlay from './components/NoiseOverlay';
import Loader from './components/Loader';
import Cooking from './components/Cooking';
import Resources from './components/Resources';
import CyberBackground from './components/CyberBackground';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(5);
  const [loadStatus, setLoadStatus] = useState('INITIALIZING PRISM NODE');
  const navigate = useNavigate();
  const location = useLocation();

  const handleLoadProgress = useCallback((pct, status) => {
    setLoadProgress((prev) => (pct > prev ? pct : prev));
    if (status) setLoadStatus(status);
  }, []);

  const handleLoadComplete = useCallback(() => {
    setLoadProgress(100);
    setLoadStatus('SYSTEM READY');
    setIsLoading(false);
  }, []);

  // Fallback preloader sequence for non-home routes + hard safety ceiling
  useEffect(() => {
    if (!isLoading) return;

    let cancelled = false;
    if (location.pathname !== '/') {
      setLoadProgress(35);
      setLoadStatus('LOADING PAGE MODULES');
      Promise.race([
        document.fonts?.ready ?? Promise.resolve(),
        new Promise((r) => setTimeout(r, 2000)),
      ]).then(() => {
        if (cancelled) return;
        setLoadProgress(85);
        setLoadStatus('WARMING ANIMATIONS');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            if (!cancelled) handleLoadComplete();
          });
        });
      });
    }

    const ceiling = setTimeout(() => {
      if (!cancelled) handleLoadComplete();
    }, 7000);

    return () => {
      cancelled = true;
      clearTimeout(ceiling);
    };
  }, [isLoading, location.pathname, handleLoadComplete]);

  // Prevent background scrolling while assets and shaders warm up
  useEffect(() => {
    if (isLoading) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  useEffect(() => {
    const preventGesture = (e) => e.preventDefault();
    const preventWheelZoom = (e) => {
      if (e.ctrlKey || e.metaKey) e.preventDefault();
    };
    const preventKeyZoom = (e) => {
      if ((e.ctrlKey || e.metaKey) && ['+', '-', '=', '0'].includes(e.key)) {
        e.preventDefault();
      }
    };

    document.addEventListener('gesturestart', preventGesture, { passive: false });
    document.addEventListener('gesturechange', preventGesture, { passive: false });
    window.addEventListener('wheel', preventWheelZoom, { passive: false });
    window.addEventListener('keydown', preventKeyZoom);

    return () => {
      document.removeEventListener('gesturestart', preventGesture);
      document.removeEventListener('gesturechange', preventGesture);
      window.removeEventListener('wheel', preventWheelZoom);
      window.removeEventListener('keydown', preventKeyZoom);
    };
  }, []);

  // Enable Lenis smooth scroll on desktop only after preload completes
  useEffect(() => {
    if (isLoading) return;
    const isMobile = window.innerWidth < 1024 || 'ontouchstart' in window;
    if (isMobile) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    let rafId = 0;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [isLoading]);

  return (
    <div className="bg-background min-h-screen text-foreground selection:bg-primary selection:text-primary-foreground overflow-x-clip w-full">
      {/* REAL-TIME SPLASH PRELOADER */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <motion.div
            key="splash-screen"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#07080b]"
          >
            <Loader progress={loadProgress} status={loadStatus} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* GLOBAL OVERLAYS */}
      <CyberBackground />
      <NoiseOverlay />

      {/* SECONDARY FLOATING NAV (Shown on sub-pages & below the Prism scroll stage) */}
      <Navbar />

      <main className="relative z-10 min-h-screen">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <BlockchainPrismShowcase
                  onLoadProgress={handleLoadProgress}
                  onLoadComplete={handleLoadComplete}
                />
                <About />
                <Perks />
                <Events />
                <FAQ />
              </>
            }
          />

          <Route path="/resources" element={<Resources />} />

          <Route
            path="/cooking"
            element={<Cooking onBack={() => navigate('/')} />}
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
