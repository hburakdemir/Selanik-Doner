import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import siteData from '../../data/site.json';

function FloatingItem({ item, mousePos }) {
  const x = mousePos.x * item.speed * 60;
  const y = mousePos.y * item.speed * 60;

  const isLogo = item.type === 'logo';

  return (
    <motion.div
      className="floating-item"
      style={{
        left: `${item.x}%`,
        top: `${item.y}%`,
        width: item.size,
        height: item.size,
      }}
      animate={{
        x,
        y,
        rotate: [0, item.speed * 20, -item.speed * 15, 0],
      }}
      transition={{
        x: { type: 'spring', stiffness: 40, damping: 20 },
        y: { type: 'spring', stiffness: 40, damping: 20 },
        rotate: { duration: 6 + item.id, repeat: Infinity, ease: 'easeInOut' },
      }}
      initial={{ opacity: 0, scale: 0, rotate: -30 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.2, zIndex: 10 }}
    >
      {isLogo ? (
        <div
          className="floating-logo"
          style={{ background: item.bg }}
        >
          <span>{item.logo}</span>
          <div className="logo-tooltip">{item.label}</div>
        </div>
      ) : (
        <div className="floating-emoji">
          <span style={{ fontSize: item.size * 0.55 }}>{item.emoji}</span>
          <div className="emoji-tooltip">{item.label}</div>
        </div>
      )}
    </motion.div>
  );
}

export default function FloatingElements() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      setMousePos({
        x: (e.clientX - centerX) / (rect.width / 2),
        y: (e.clientY - centerY) / (rect.height / 2),
      });
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div ref={containerRef} className="floating-container">
      {siteData.floatingElements.map((item) => (
        <FloatingItem key={item.id} item={item} mousePos={mousePos} />
      ))}

      <style>{`
        .floating-container {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .floating-item {
          position: absolute;
          pointer-events: all;
          cursor: none;
          z-index: 5;
          transform-origin: center;
        }

        .floating-emoji,
        .floating-logo {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          filter: drop-shadow(0 8px 20px rgba(0,0,0,0.4));
          backdrop-filter: blur(4px);
        }

        .floating-emoji {
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
        }

        .floating-logo {
          border-radius: 14px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.3);
        }

        .floating-logo span {
          font-weight: 800;
          font-size: 1rem;
          color: white;
          font-family: var(--font-body);
          letter-spacing: -0.03em;
        }

        .emoji-tooltip,
        .logo-tooltip {
          position: absolute;
          bottom: calc(100% + 8px);
          left: 50%;
          transform: translateX(-50%);
          background: rgba(13,10,7,0.9);
          border: 1px solid var(--color-border-strong);
          color: var(--color-cream);
          font-size: 0.65rem;
          font-family: var(--font-body);
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 10px;
          border-radius: 2px;
          white-space: nowrap;
          opacity: 0;
          transition: opacity 0.2s;
          pointer-events: none;
        }

        .floating-item:hover .emoji-tooltip,
        .floating-item:hover .logo-tooltip {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}
