import { lazy, Suspense, useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import PageTransition from '../components/PageTransition/PageTransition';
import FloatingElements from '../components/FloatingElements/FloatingElements';
import AnimatedSection, { AnimatedItem } from '../components/AnimatedSection/AnimatedSection';
import BranchCard from '../components/BranchCard/BranchCard';

import siteData from '../data/site.json';
import branches from '../data/branches.json';

export default function Home() {
  const { hero, about, gallery } = siteData;
  const previewPhotos = gallery.slice(0, 4);

  return (
    <PageTransition>
      {/* ─── HERO ─── */}
      <section className="hero-section">
        <div className="hero-bg">
          <img src={hero.image} alt="Selanik Döner" />
          <div className="hero-overlay" />
        </div>

        <FloatingElements />

        {/* Hero Content */}
        <div className="hero-content">
          <motion.div
            className="hero-tag"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <span className="tag-line" />
            <span>Est. 1987</span>
            <span className="tag-line" />
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            Selanik
            <br />
            <span className="hero-title-accent">Döner</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          >
            <Link to="/menu" className="btn-gold">
              <span>Menüyü Gör</span>
            </Link>
            <Link to="/branches" className="btn-outline">
              <span>Şubeler</span>
            </Link>
          </motion.div>
        </div>

        {/* Bottom phone ticker */}
        <motion.div
          className="hero-phone-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <div className="phone-bar-inner">
            {Array(6).fill(null).map((_, i) => (
              <span key={i} className="phone-bar-item">
                <span className="phone-bar-label">{hero.tagline}:</span>
                <span className="phone-bar-number">{hero.phone}</span>
                <span className="phone-bar-sep">◆</span>
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ─── BRANCHES SECTION ─── */}
      <section className="home-section" style={{ padding: '100px 60px' }}>
        <AnimatedSection preset="fadeUp" className="section-header">
          <div className="section-tag">Şubelerimiz</div>
          <h2 className="section-title">Size En Yakın <br /><em>Selanik Döner</em></h2>
        </AnimatedSection>

        <AnimatedSection preset="fadeUp" delay={0.2} stagger staggerChildren={0.12}>
          <div className="branches-grid">
            {branches.map((branch) => (
              <AnimatedItem key={branch.id} preset="scaleUp">
                <BranchCard branch={branch} />
              </AnimatedItem>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* ─── HISTORY SECTION ─── */}
      <section className="home-section history-section">
        <AnimatedSection preset="fadeLeft" className="history-image-col">
          <div className="history-img-frame">
            <img src={about.historyImage} alt="Tarihimiz" />
            <div className="history-img-badge">
              <span className="badge-year">1987</span>
              <span className="badge-label">Kuruluş</span>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection preset="fadeRight" className="history-text-col">
          <div className="section-tag">Hikayemiz</div>
          <h2 className="section-title">{about.subtitle}</h2>
          <div className="gold-divider" style={{ margin: '24px 0' }} />
          <p className="history-desc">{about.description}</p>
          <p className="history-desc" style={{ marginTop: 16 }}>{about.story}</p>

          <div className="stats-grid">
            {about.stats.map((stat) => (
              <div key={stat.label} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>

          <Link to="/about" className="btn-gold" style={{ marginTop: 32, display: 'inline-flex' }}>
            <span>Daha Fazla Bilgi</span>
          </Link>
        </AnimatedSection>
      </section>

      {/* ─── PHOTOS SECTION ─── */}
      <section className="home-section photos-section" style={{ padding: '100px 60px' }}>
        <AnimatedSection preset="fadeUp" className="section-header">
          <div className="section-tag">Galeri</div>
          <h2 className="section-title">Lezzeti <em>Hisset</em></h2>
        </AnimatedSection>

        <AnimatedSection preset="scaleUp" delay={20}>
            {previewPhotos.map((photo) => (
              <SwiperSlide key={photo.id}>
                <div className="gallery-slide">
                  <img src={photo.thumb} alt={photo.alt} loading="lazy" />
                  <div className="gallery-slide-overlay">
                    <span>{photo.alt}</span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
        </AnimatedSection>

        <AnimatedSection preset="fadeUp" delay={0.3} className="photos-cta">
          <Link to="/images" className="btn-outline">
            <span>Tüm Fotoğrafları Gör</span>
          </Link>
        </AnimatedSection>
      </section>

      <style>{`
        /* HERO */
        .hero-section {
          position: relative;
          height: 100vh;
          min-height: 700px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(13,10,7,0.85) 0%,
            rgba(13,10,7,0.5) 50%,
            rgba(13,10,7,0.75) 100%
          );
        }

        .hero-content {
          position: relative;
          z-index: 10;
          text-align: center;
          padding: 0 24px;
          max-width: 800px;
        }

        .hero-tag {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-bottom: 24px;
          font-family: var(--font-body);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: var(--color-gold);
        }

        .tag-line {
          width: 50px;
          height: 1px;
          background: var(--color-gold);
          opacity: 0.6;
        }

        .hero-title {
          font-family: var(--font-heading);
          font-size: clamp(4rem, 10vw, 8rem);
          font-weight: 900;
          color: var(--color-cream);
          line-height: 0.95;
          letter-spacing: -0.02em;
          text-shadow: 0 4px 40px rgba(0,0,0,0.5);
          margin-bottom: 24px;
        }

        .hero-title-accent {
          color: var(--color-gold);
          font-style: italic;
        }

        .hero-subtitle {
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-style: italic;
          color: var(--color-cream-dim);
          margin-bottom: 40px;
          letter-spacing: 0.05em;
        }

        .hero-cta {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        /* Phone bar */
        .hero-phone-bar {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 10;
          background: rgba(200,150,30,0.9);
          backdrop-filter: blur(8px);
          padding: 12px 0;
          overflow: hidden;
        }

        .phone-bar-inner {
          display: flex;
          animation: ticker 18s linear infinite;
          width: max-content;
        }

        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .phone-bar-item {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 0 40px;
          font-family: var(--font-body);
          white-space: nowrap;
        }

        .phone-bar-label {
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: rgba(13,10,7,0.8);
        }

        .phone-bar-number {
          font-size: 0.85rem;
          font-weight: 800;
          color: var(--color-bg);
          letter-spacing: 0.05em;
        }

        .phone-bar-sep {
          color: rgba(13,10,7,0.4);
          font-size: 0.6rem;
        }

        /* Sections */
        .home-section {
          position: relative;
        }

        .section-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .section-title {
          font-family: var(--font-heading);
          font-size: clamp(2rem, 4vw, 3rem);
          color: var(--color-cream);
          line-height: 1.15;
          letter-spacing: 0.04em;
        }

        .section-title em {
          font-style: italic;
          color: var(--color-gold);
          font-family: var(--font-display);
        }

        /* Branches grid */
        .branches-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
        }

        /* History */
        .history-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          min-height: 600px;
          background: var(--color-surface);
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
        }

        .history-image-col {
          position: relative;
          overflow: hidden;
        }

        .history-img-frame {
          position: relative;
          height: 100%;
          min-height: 500px;
        }

        .history-img-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .history-img-badge {
          position: absolute;
          bottom: 32px;
          right: -20px;
          background: var(--color-gold);
          color: var(--color-bg);
          padding: 20px 28px;
          text-align: center;
          box-shadow: var(--shadow-card);
        }

        .badge-year {
          display: block;
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 900;
          line-height: 1;
        }

        .badge-label {
          display: block;
          font-family: var(--font-body);
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          margin-top: 4px;
          opacity: 0.8;
        }

        .history-text-col {
          padding: 80px 80px 80px 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .history-desc {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          line-height: 1.8;
        }

        /* Stats */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-top: 40px;
          padding-top: 40px;
          border-top: 1px solid var(--color-border);
        }

        .stat-item {
          text-align: center;
        }

        .stat-value {
          display: block;
          font-family: var(--font-heading);
          font-size: 1.7rem;
          color: var(--color-gold);
          font-weight: 900;
          line-height: 1;
          margin-bottom: 6px;
        }

        .stat-label {
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--color-text-muted);
        }

        /* Photos */
        .photos-section .section-header {
          margin-bottom: 50px;
        }

        .photos-swiper {
          padding-bottom: 50px !important;
        }

        .gallery-slide {
          aspect-ratio: 4/3;
          border-radius: 4px;
          overflow: hidden;
          position: relative;
          border: 1px solid var(--color-border);
        }

        .gallery-slide img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s var(--transition-smooth);
        }

        .gallery-slide:hover img {
          transform: scale(1.08);
        }

        .gallery-slide-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 50%, rgba(13,10,7,0.85));
          opacity: 0;
          transition: opacity 0.3s;
          display: flex;
          align-items: flex-end;
          padding: 16px;
        }

        .gallery-slide:hover .gallery-slide-overlay {
          opacity: 1;
        }

        .gallery-slide-overlay span {
          font-family: var(--font-display);
          font-size: 0.85rem;
          font-style: italic;
          color: var(--color-cream);
        }

        .photos-cta {
          text-align: center;
          margin-top: 40px;
        }

        /* Responsive */
        @media (max-width: 1100px) {
          .history-text-col {
            padding: 60px 40px;
          }
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .branches-grid {
            grid-template-columns: 1fr;
          }
          .history-section {
            grid-template-columns: 1fr;
          }
          .history-image-col {
            height: 300px;
          }
          .history-img-frame {
            min-height: 300px;
          }
          .history-img-badge {
            right: 20px;
          }
          .history-text-col {
            padding: 40px 24px;
          }
          .home-section {
            padding-left: 24px !important;
            padding-right: 24px !important;
          }
        }
      `}</style>
    </PageTransition>
  );
}
