import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { cloneElement, useState, useEffect } from 'react';

export default function AnimatedOutlet() {
  const location = useLocation();
  const outlet = useOutlet();
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [hasLoader] = useState(() => !sessionStorage.getItem('desa-loader-seen'));

  useEffect(() => {
    setIsInitialLoad(false);
  }, []);

  if (isInitialLoad) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 16,
          delay: hasLoader ? 1.2 : 0,
        }}
        style={{ width: '100%' }}
      >
        {outlet}
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { type: 'spring', stiffness: 260, damping: 16 },
        }}
        exit={{
          opacity: 0,
          transition: { duration: 0.25, ease: 'easeInOut' },
        }}
        style={{ width: '100%' }}
      >
        {outlet ? cloneElement(outlet, { key: location.pathname }) : null}
      </motion.div>
    </AnimatePresence>
  );
}