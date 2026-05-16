import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiClock, FiNavigation } from 'react-icons/fi';

export default function BranchCard({ branch }) {
  return (
    <motion.div
      className="branch-card"
      whileHover={{ y: -8 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="branch-img-wrap">
        <img src={branch.image} alt={branch.name} loading="lazy" />
        <div className="branch-img-overlay" />
        <div className="branch-label" style={{ background: branch.labelColor }}>
          {branch.label}
        </div>
      </div>

      <div className="branch-body">
        <h3>{branch.name}</h3>

        <div className="branch-info">
          <div className="branch-info-row">
            <FiMapPin />
            <span>{branch.address}</span>
          </div>
          <div className="branch-info-row">
            <FiPhone />
            <span>{branch.phone}</span>
          </div>
          <div className="branch-info-row">
            <FiClock />
            <span>{branch.hours}</span>
          </div>
        </div>

        <div className="branch-features">
          {branch.features.map((f) => (
            <span key={f} className="branch-feature-tag">{f}</span>
          ))}
        </div>

        <a
          href={branch.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="branch-directions-btn"
        >
          <FiNavigation />
          <span>Yol Tarifi Al</span>
        </a>
      </div>

      <style>{`
        .branch-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 4px;
          overflow: hidden;
          cursor: none;
          transition: border-color 0.3s, box-shadow 0.3s;
        }

        .branch-card:hover {
          border-color: var(--color-border-strong);
          box-shadow: var(--shadow-card), var(--shadow-gold);
        }

        .branch-img-wrap {
          position: relative;
          aspect-ratio: 16/9;
          overflow: hidden;
        }

        .branch-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s var(--transition-smooth);
        }

        .branch-card:hover .branch-img-wrap img {
          transform: scale(1.06);
        }

        .branch-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 50%, rgba(13,10,7,0.8));
        }

        .branch-label {
          position: absolute;
          top: 18px;
          left: 18px;
          padding: 6px 14px;
          color: white;
          font-family: var(--font-body);
          font-size: 0.65rem;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          border-radius: 2px;
        }

        .branch-body {
          background: white;
          padding: 24px;
          background: var(--color-bg-2);
        }

        .branch-body h3 {
          font-family: var(--font-display);
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--color-cream);
          margin-bottom: 18px;
          line-height: 1.3;
        }

        .branch-info {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 18px;
        }

        .branch-info-row {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.8rem;
          color: var(--color-text-muted);
          line-height: 1.5;
        }

        .branch-info-row svg {
          color: var(--color-gold-dim);
          margin-top: 2px;
          flex-shrink: 0;
          font-size: 0.85rem;
        }

        .branch-features {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 20px;
        }

        .branch-feature-tag {
          font-family: var(--font-body);
          font-size: 0.62rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 4px 10px;
          border: 1px solid var(--color-border-strong);
          color: var(--color-gold-dim);
          border-radius: 2px;
        }

        .branch-directions-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 11px 22px;
          background: linear-gradient(135deg, var(--color-gold-dim), var(--color-gold));
          color: var(--color-bg);
          font-family: var(--font-body);
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 2px;
          transition: all 0.3s;
          cursor: none;
        }

        .branch-directions-btn:hover {
          background: linear-gradient(135deg, var(--color-gold), var(--color-gold-light));
          transform: translateY(-1px);
        }
      `}</style>
    </motion.div>
  );
}
