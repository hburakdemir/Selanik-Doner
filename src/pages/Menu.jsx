import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition/PageTransition';
import AnimatedSection, { AnimatedItem } from '../components/AnimatedSection/AnimatedSection';
import MenuCard from '../components/MenuCard/MenuCard';
import menuData from '../data/menu.json';

const categories = ['Tümü', ...new Set(menuData.map((i) => i.category))];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('Tümü');

  const filtered = activeCategory === 'Tümü'
    ? menuData
    : menuData.filter((i) => i.category === activeCategory);

  return (
    <PageTransition>
      <div className="page-wrapper">
        <AnimatedSection preset="fadeUp" className="page-header">
          <div className="section-tag" style={{ justifyContent: 'center' }}>Selanik Döner</div>
          <h1>Menümüz</h1>
          <p>Geleneksel tariflerle hazırlanan, taze malzemelerle sunulan lezzetlerimizi keşfedin.</p>
        </AnimatedSection>

        {/* Category Filter */}
        <AnimatedSection preset="fadeUp" delay={0.1}>
          <div className="menu-filter">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                {cat}
                {activeCategory === cat && (
                  <motion.span
                    className="filter-indicator"
                    layoutId="filter-indicator"
                  />
                )}
              </motion.button>
            ))}
          </div>
        </AnimatedSection>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="menu-grid"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
              >
                <MenuCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        .menu-filter {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          margin-bottom: 60px;
        }

        .filter-btn {
          position: relative;
          padding: 10px 22px;
          background: transparent;
          border: 1px solid var(--color-border);
          color: var(--color-text-muted);
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.25s;
          overflow: hidden;
        }

        .filter-btn:hover {
          color: var(--color-cream);
          border-color: var(--color-border-strong);
        }

        .filter-btn.active {
          color: var(--color-bg);
          background: var(--color-gold);
          border-color: var(--color-gold);
        }

        .filter-indicator {
          position: absolute;
          inset: 0;
          background: var(--color-gold);
          z-index: -1;
        }

        .menu-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }

        @media (max-width: 1300px) {
          .menu-grid { grid-template-columns: repeat(3, 1fr); }
        }

        @media (max-width: 900px) {
          .menu-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 560px) {
          .menu-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </PageTransition>
  );
}
