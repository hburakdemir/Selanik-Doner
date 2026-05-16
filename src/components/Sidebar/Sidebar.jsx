import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiHome, FiInfo, FiList, FiMapPin, FiPhone, FiMenu, FiX, FiImage
} from 'react-icons/fi';
import siteData from '../../data/site.json';

const iconMap = {
  'Anasayfa': FiHome,
  'Hakkımızda': FiInfo,
  'Menü': FiList,
  'Şubeler': FiMapPin,
  'İletişim': FiPhone,
  'Galeri': FiImage,
};

const navItems = siteData.nav;

const logoVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.4,0,0.2,1] } }
};

const topItems = navItems.slice(0, 2);
const bottomItems = navItems.slice(2);

export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setTimeout(() => setMounted(true), 100);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const sidebarContent = (
    <div className="sidebar-inner">
      {/* Logo */}
      <motion.div
        className="sidebar-logo"
        variants={logoVariants}
        initial="hidden"
        animate={mounted ? "visible" : "hidden"}
      >
        <NavLink to="/" className="logo-link">
          <div className="logo-emblem">
            <span className="logo-s">S</span>
            <div className="logo-lines">
              <span />
              <span />
            </div>
          </div>
          <div className="logo-text">
            <span className="logo-name">Selanik</span>
            <span className="logo-sub">Döner</span>
          </div>
        </NavLink>
      </motion.div>

      {/* Top nav items (animate upward) */}
      <nav className="sidebar-nav">
        <div className="nav-group nav-top">
          {topItems.map((item, i) => {
            const Icon = iconMap[item.label] || FiHome;
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: 60 }}
                animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.7, ease: [0.175, 0.885, 0.32, 1.275] }}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  end={item.path === '/'}
                >
                  <span className="nav-icon"><Icon /></span>
                  <span className="nav-label">{item.label}</span>
                  <span className="nav-dot" />
                </NavLink>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="nav-divider"
          initial={{ scaleX: 0 }}
          animate={mounted ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
        />

        <div className="nav-group nav-bottom">
          {bottomItems.map((item, i) => {
            const Icon = iconMap[item.label] || FiHome;
            return (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, y: -60 }}
                animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: -60 }}
                transition={{ delay: 0.3 + i * 0.12, duration: 0.7, ease: [0.175, 0.885, 0.32, 1.275] }}
              >
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  <span className="nav-icon"><Icon /></span>
                  <span className="nav-label">{item.label}</span>
                  <span className="nav-dot" />
                </NavLink>
              </motion.div>
            );
          })}

          {/* Gallery extra */}
          <motion.div
            initial={{ opacity: 0, y: -60 }}
            animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: -60 }}
            transition={{ delay: 0.66, duration: 0.7, ease: [0.175, 0.885, 0.32, 1.275] }}
          >
            <NavLink
              to="/images"
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon"><FiImage /></span>
              <span className="nav-label">Galeri</span>
              <span className="nav-dot" />
            </NavLink>
          </motion.div>
        </div>
      </nav>

      {/* Bottom accent */}
      <motion.div
        className="sidebar-footer"
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.9 }}
      >
        <p className="sidebar-tagline">Est. 1987</p>
        <div className="sidebar-ornament">
          <span />
          <span className="ornament-diamond" />
          <span />
        </div>
      </motion.div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="sidebar desktop-sidebar">
        {sidebarContent}
      </aside>

      {/* Mobile Hamburger */}
      <button
        className="hamburger-btn"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <FiMenu />
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="sidebar mobile-sidebar"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            >
              <button
                className="mobile-close"
                onClick={() => setMobileOpen(false)}
              >
                <FiX />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <style>{`
        .sidebar {
          width: var(--sidebar-width);
          height: 100vh;
          background: var(--color-surface);
          border-right: 1px solid var(--color-border);
          position: fixed;
          left: 0;
          top: 0;
          z-index: 1000;
          display: flex;
          flex-direction: column;
        }

        .sidebar::before {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          width: 1px;
          height: 100%;
          background: linear-gradient(180deg, transparent, var(--color-gold-dim) 30%, var(--color-gold-dim) 70%, transparent);
          opacity: 0.4;
        }

        .sidebar-inner {
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 40px 0 32px;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .sidebar-logo {
          padding: 0 28px 40px;
          border-bottom: 1px solid var(--color-border);
          margin-bottom: 40px;
        }

        .logo-link {
          display: flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
        }

        .logo-emblem {
          width: 46px;
          height: 46px;
          border: 1.5px solid var(--color-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          flex-shrink: 0;
          transform: rotate(45deg);
        }

        .logo-s {
          font-family: var(--font-heading);
          font-size: 1.3rem;
          color: var(--color-gold);
          transform: rotate(-45deg);
          line-height: 1;
        }

        .logo-text {
          display: flex;
          flex-direction: column;
        }

        .logo-name {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          color: var(--color-cream);
          letter-spacing: 0.1em;
          line-height: 1;
        }

        .logo-sub {
          font-family: var(--font-body);
          font-size: 0.65rem;
          color: var(--color-gold);
          letter-spacing: 0.25em;
          text-transform: uppercase;
          margin-top: 4px;
        }

        .sidebar-nav {
          flex: 1;
          padding: 0 20px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .nav-group {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .nav-divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, var(--color-gold-dim), transparent);
          margin: 16px 0;
          transform-origin: left;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 13px 16px;
          border-radius: 3px;
          text-decoration: none;
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: 0.8rem;
          font-weight: 500;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          position: relative;
          transition: all 0.3s var(--transition-smooth);
          cursor: none;
        }

        .nav-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 0;
          height: 60%;
          background: var(--color-gold);
          border-radius: 0 2px 2px 0;
          transition: width 0.3s var(--transition-smooth);
        }

        .nav-item:hover {
          color: var(--color-cream);
          background: rgba(200, 150, 30, 0.05);
        }

        .nav-item.active {
          color: var(--color-gold);
          background: rgba(200, 150, 30, 0.08);
        }

        .nav-item.active::before {
          width: 3px;
        }

        .nav-icon {
          font-size: 1rem;
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        .nav-label {
          flex: 1;
        }

        .nav-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--color-gold);
          opacity: 0;
          transition: opacity 0.3s;
          flex-shrink: 0;
        }

        .nav-item.active .nav-dot,
        .nav-item:hover .nav-dot {
          opacity: 1;
        }

        .sidebar-footer {
          padding: 24px 28px 0;
          border-top: 1px solid var(--color-border);
          text-align: center;
        }

        .sidebar-tagline {
          font-family: var(--font-display);
          font-size: 0.75rem;
          font-style: italic;
          color: var(--color-gold-dim);
          letter-spacing: 0.15em;
          margin-bottom: 12px;
        }

        .sidebar-ornament {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .sidebar-ornament span {
          flex: 1;
          height: 1px;
          background: var(--color-border);
        }

        .ornament-diamond {
          flex: none !important;
          width: 6px !important;
          height: 6px !important;
          border: 1px solid var(--color-gold-dim) !important;
          transform: rotate(45deg);
          background: transparent !important;
        }

        /* Hamburger */
        .hamburger-btn {
          display: none;
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 1100;
          width: 46px;
          height: 46px;
          background: var(--color-surface);
          border: 1px solid var(--color-border-strong);
          color: var(--color-gold);
          font-size: 1.3rem;
          align-items: center;
          justify-content: center;
          border-radius: 2px;
          cursor: pointer;
        }

        .mobile-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.7);
          z-index: 1050;
          backdrop-filter: blur(4px);
        }

        .mobile-sidebar {
          z-index: 1060;
        }

        .mobile-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: transparent;
          border: 1px solid var(--color-border);
          color: var(--color-gold);
          font-size: 1.2rem;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 2px;
          cursor: pointer;
          z-index: 10;
        }

        @media (max-width: 1024px) {
          .desktop-sidebar { display: none; }
          .hamburger-btn { display: flex; }
        }
      `}</style>
    </>
  );
}
