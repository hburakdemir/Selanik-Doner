import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function LightBox({ images, current, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  if (current === null) return null;
  const img = images[current];

  return (
    <AnimatePresence>
      <motion.div
        className="lightbox-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="lightbox-content"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="lightbox-close" onClick={onClose}><FiX /></button>
          <button className="lightbox-prev" onClick={onPrev}><FiChevronLeft /></button>

          <div className="lightbox-img-wrap">
            <motion.img
              key={current}
              src={img.src}
              alt={img.alt}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
            />
          </div>

          <button className="lightbox-next" onClick={onNext}><FiChevronRight /></button>

          <div className="lightbox-caption">
            <span>{img.alt}</span>
            <span className="lightbox-counter">{current + 1} / {images.length}</span>
          </div>
        </motion.div>
      </motion.div>

      <style>{`
        .lightbox-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.92);
          z-index: 5000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          backdrop-filter: blur(8px);
        }

        .lightbox-content {
          position: relative;
          max-width: 90vw;
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .lightbox-img-wrap {
          border: 1px solid var(--color-border-strong);
          border-radius: 4px;
          overflow: hidden;
          max-height: 80vh;
        }

        .lightbox-img-wrap img {
          max-width: 85vw;
          max-height: 78vh;
          object-fit: contain;
          display: block;
        }

        .lightbox-close,
        .lightbox-prev,
        .lightbox-next {
          position: absolute;
          background: rgba(13,10,7,0.8);
          border: 1px solid var(--color-border-strong);
          color: var(--color-gold);
          font-size: 1.3rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 2px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .lightbox-close {
          top: -16px;
          right: -16px;
          width: 40px;
          height: 40px;
          z-index: 10;
        }

        .lightbox-prev,
        .lightbox-next {
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
        }

        .lightbox-prev { left: -60px; }
        .lightbox-next { right: -60px; }

        .lightbox-close:hover,
        .lightbox-prev:hover,
        .lightbox-next:hover {
          background: rgba(200, 150, 30, 0.15);
          border-color: var(--color-gold);
        }

        .lightbox-caption {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          padding: 14px 4px 0;
          font-family: var(--font-body);
          font-size: 0.8rem;
          color: var(--color-text-muted);
        }

        .lightbox-counter {
          color: var(--color-gold-dim);
          font-size: 0.72rem;
          letter-spacing: 0.1em;
        }

        @media (max-width: 768px) {
          .lightbox-prev { left: 8px; z-index: 10; }
          .lightbox-next { right: 8px; z-index: 10; }
          .lightbox-img-wrap img { max-width: 90vw; }
        }
      `}</style>
    </AnimatePresence>
  );
}
