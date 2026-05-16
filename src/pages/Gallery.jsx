import { useState } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition/PageTransition';
import AnimatedSection from '../components/AnimatedSection/AnimatedSection';
import LightBox from '../components/Gallery/LightBox';
import siteData from '../data/site.json';

const { gallery } = siteData;
const allCategories = ['Tümü', ...new Set(gallery.map((g) => g.category))];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = activeCategory === 'Tümü'
    ? gallery
    : gallery.filter((g) => g.category === activeCategory);

  const handleNext = () => setLightboxIndex((i) => (i + 1) % filtered.length);
  const handlePrev = () => setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length);

  return (
    <PageTransition>
      <div className="page-wrapper">
        <AnimatedSection preset="fadeUp" className="page-header">
          <div className="section-tag" style={{ justifyContent: 'center' }}>Fotoğraflar</div>
          <h1>Galeri</h1>
          <p>Lezzetlerimizden ve mekanlarımızdan kareler. Her bir fotoğraf bir hikaye anlatır.</p>
        </AnimatedSection>

        {/* Category Filter */}
        <AnimatedSection preset="fadeUp" delay={0.1}>
          <div className="gallery-filter">
            {allCategories.map((cat) => (
              <motion.button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </AnimatedSection>

        {/* Gallery Grid */}
        <motion.div
          className="gallery-grid"
          layout
        >
          {filtered.map((photo, i) => (
            <motion.div
              key={photo.id}
              className={`gallery-grid-item ${i % 5 === 0 || i % 7 === 0 ? 'wide' : ''}`}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: i * 0.05, duration: 0.45 }}
              onClick={() => setLightboxIndex(i)}
              whileHover={{ scale: 1.02 }}
            >
              <div className="gallery-grid-inner">
                <img src={photo.thumb} alt={photo.alt} loading="lazy" />
                <div className="gallery-grid-overlay">
                  <div className="overlay-content">
                    <span className="overlay-title">{photo.alt}</span>
                    <span className="overlay-cat">{photo.category}</span>
                    <span className="overlay-icon">⊕</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {lightboxIndex !== null && (
          <LightBox
            images={filtered}
            current={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      </div>

      <style>{`
        .gallery-filter {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          justify-content: center;
          margin-bottom: 50px;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 260px;
          gap: 12px;
        }

        .gallery-grid-item {
          cursor: none;
          border-radius: 4px;
          overflow: hidden;
          border: 1px solid var(--color-border);
          transition: border-color 0.3s;
        }

        .gallery-grid-item.wide {
          grid-column: span 2;
        }

        .gallery-grid-item:hover {
          border-color: var(--color-border-strong);
        }

        .gallery-grid-inner {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .gallery-grid-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s var(--transition-smooth);
        }

        .gallery-grid-item:hover .gallery-grid-inner img {
          transform: scale(1.07);
        }

        .gallery-grid-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 30%, rgba(13,10,7,0.9));
          opacity: 0;
          transition: opacity 0.35s;
          display: flex;
          align-items: flex-end;
          padding: 20px;
        }

        .gallery-grid-item:hover .gallery-grid-overlay {
          opacity: 1;
        }

        .overlay-content {
          display: flex;
          flex-direction: column;
          gap: 4px;
          width: 100%;
        }

        .overlay-title {
          font-family: var(--font-display);
          font-size: 0.9rem;
          font-weight: 700;
          font-style: italic;
          color: var(--color-cream);
        }

        .overlay-cat {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--color-gold);
        }

        .overlay-icon {
          position: absolute;
          top: -8px;
          right: 0;
          font-size: 1.4rem;
          color: var(--color-gold);
          opacity: 0.8;
        }

        @media (max-width: 1024px) {
          .gallery-grid {
            grid-template-columns: repeat(3, 1fr);
            grid-auto-rows: 220px;
          }
        }

        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 180px;
          }
          .gallery-grid-item.wide {
            grid-column: span 1;
          }
        }

        @media (max-width: 480px) {
          .gallery-grid {
            grid-template-columns: 1fr;
            grid-auto-rows: 220px;
          }
        }
      `}</style>
    </PageTransition>
  );
}
