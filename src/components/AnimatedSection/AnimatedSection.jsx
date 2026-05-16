import { motion } from 'framer-motion';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const presets = {
  fadeUp: {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  },
  fadeDown: {
    hidden: { opacity: 0, y: -40 },
    visible: { opacity: 1, y: 0 }
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 }
  },
  fadeRight: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 }
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 }
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  }
};

export default function AnimatedSection({
  children,
  preset = 'fadeUp',
  delay = 0,
  duration = 0.65,
  className = '',
  style = {},
  as: Tag = 'div',
  stagger = false,
  staggerChildren = 0.1,
}) {
  const { ref, isInView } = useScrollReveal();
  const variants = presets[preset];

  const containerVariants = stagger ? {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren: delay,
      }
    }
  } : {
    hidden: variants.hidden,
    visible: {
      ...variants.visible,
      transition: {
        duration,
        delay,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  return (
    <motion.div
      ref={ref}
      variants={stagger ? containerVariants : undefined}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      {...(!stagger && {
        initial: variants.hidden,
        animate: isInView ? {
          ...variants.visible,
          transition: { duration, delay, ease: [0.4, 0, 0.2, 1] }
        } : variants.hidden
      })}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedItem({ children, preset = 'fadeUp', className = '', style = {} }) {
  const variants = presets[preset];
  return (
    <motion.div
      variants={{
        hidden: variants.hidden,
        visible: { ...variants.visible, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }
      }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
