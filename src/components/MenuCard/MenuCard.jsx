import { motion } from 'framer-motion';

export default function MenuCard({ item }) {
  return (
    <motion.div
      className="menu-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className="menu-card-img-wrap">
        <img src={item.image} alt={item.name} loading="lazy" />
        {item.badge && (
          <span className="menu-badge">{item.badge}</span>
        )}
        <div className="menu-img-overlay" />
      </div>
      <div className="menu-card-body">
        <div className="menu-card-top">
          <h3>{item.name}</h3>
          <span className="menu-price">{item.price}</span>
        </div>
        <p>{item.description}</p>
      </div>

      <style>{`
        .menu-card {
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 4px;
          overflow: hidden;
          cursor: none;
          transition: border-color 0.3s, box-shadow 0.3s;
        }

        .menu-card:hover {
          border-color: var(--color-border-strong);
          box-shadow: var(--shadow-card), var(--shadow-gold);
        }

        .menu-card-img-wrap {
          position: relative;
          aspect-ratio: 4/3;
          overflow: hidden;
        }

        .menu-card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s var(--transition-smooth);
        }

        .menu-card:hover .menu-card-img-wrap img {
          transform: scale(1.08);
        }

        .menu-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, transparent 40%, rgba(13,10,7,0.7));
        }

        .menu-badge {
          position: absolute;
          top: 14px;
          right: 14px;
          background: var(--color-gold);
          color: var(--color-bg);
          font-size: 0.6rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 5px 10px;
          border-radius: 2px;
          font-family: var(--font-body);
        }

        .menu-card-body {
          padding: 20px;
        }

        .menu-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 10px;
        }

        .menu-card-body h3 {
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 700;
          color: var(--color-cream);
          line-height: 1.3;
        }

        .menu-price {
          font-family: var(--font-heading);
          font-size: 0.9rem;
          color: var(--color-gold);
          white-space: nowrap;
          flex-shrink: 0;
        }

        .menu-card-body p {
          font-size: 0.78rem;
          color: var(--color-text-muted);
          line-height: 1.65;
        }
      `}</style>
    </motion.div>
  );
}
