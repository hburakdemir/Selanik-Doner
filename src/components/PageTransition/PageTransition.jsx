import { motion } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  enter: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] }
  },
  exit: { 
    opacity: 0, 
    y: -16,
    transition: { duration: 0.35, ease: [0.4, 0, 1, 1] }
  }
};

export default function PageTransition({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      style={{ minHeight: '100vh' }}
    >
      {children}
    </motion.div>
  );
}
