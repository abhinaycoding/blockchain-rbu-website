import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.jpg';

const Navbar = () => {
  const [isScrolledPast, setIsScrolledPast] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';
  const isVisible = !isHome || isScrolledPast;

  // On Home, the PrismHeroScrollShowcase renders its own integrated header.
  // Show this floating bar only once scrolled past the showcase, or on sub-pages.
  useEffect(() => {
    if (!isHome) return;

    const updateVisibility = () => {
      const showcase = document.getElementById('prism-showcase');
      if (!showcase) {
        setIsScrolledPast(true);
        return;
      }
      const rect = showcase.getBoundingClientRect();
      // Reveal once the sticky showcase has scrolled out (bottom <= 120px)
      setIsScrolledPast(rect.bottom <= 120);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [isHome]);

  const menuItems = [
    { name: 'Top', path: '/' },
    { name: 'About', path: '/#about' },
    { name: 'Perks', path: '/#perks' },
    { name: 'Events', path: '/#events' },
    { name: 'Resources', path: '/resources' },
  ];

  const handleNavClick = (e, path) => {
    setIsMobileMenuOpen(false);
    if (path === '/') {
      e.preventDefault();
      if (!isHome) navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (path.startsWith('/#')) {
      e.preventDefault();
      const id = path.slice(2);
      if (!isHome) {
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-4 pointer-events-none"
        >
          <nav className="pointer-events-auto max-w-7xl mx-auto bg-[#07080b]/85 backdrop-blur-xl border border-white/10 rounded-full px-5 sm:px-7 py-3 flex items-center justify-between shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
            {/* Brand Wordmark matching Prism header */}
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="flex items-center gap-2.5 font-sans font-extrabold tracking-[0.04em] text-sm sm:text-base text-foreground hover:opacity-90 transition-opacity"
            >
              <img
                src={logo}
                alt="Blockchain RBU Logo"
                className="w-7 h-7 rounded-full object-cover border border-white/20 shrink-0"
              />
              <span>BLOCKCHAIN RBU</span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-7 font-mono text-[11px] tracking-[0.04em] text-muted-foreground">
              {menuItems.map((item) =>
                item.path.startsWith('/#') || item.path === '/' ? (
                  <a
                    key={item.name}
                    href={item.path}
                    onClick={(e) => handleNavClick(e, item.path)}
                    className="hover:text-foreground transition-colors"
                  >
                    {item.name}
                  </a>
                ) : (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`hover:text-foreground transition-colors ${
                      location.pathname === item.path ? 'text-foreground' : ''
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              )}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <Link
                to="/cooking"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hidden sm:inline-flex font-mono text-[11px] text-foreground border border-foreground/80 rounded-full px-4 py-2 hover:bg-foreground hover:text-background transition-colors"
              >
                Join Chapter
              </Link>

              <button
                type="button"
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="md:hidden text-foreground p-1.5 rounded-full border border-white/15 hover:border-white/40 transition-colors"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              >
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="pointer-events-auto md:hidden mt-2 max-w-7xl mx-auto bg-[#07080b]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col gap-3 font-mono text-xs"
              >
                {menuItems.map((item) =>
                  item.path.startsWith('/#') || item.path === '/' ? (
                    <a
                      key={item.name}
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      className="py-2 text-muted-foreground hover:text-foreground border-b border-white/5"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-2 text-muted-foreground hover:text-foreground border-b border-white/5"
                    >
                      {item.name}
                    </Link>
                  )
                )}
                <Link
                  to="/cooking"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-2 text-center font-mono text-xs text-foreground border border-foreground/80 rounded-full px-4 py-2.5 hover:bg-foreground hover:text-background transition-colors"
                >
                  Join Chapter
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Navbar;
