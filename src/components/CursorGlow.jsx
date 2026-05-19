import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CursorGlow() {
  const [position, setPosition] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const onPointerMove = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('pointermove', onPointerMove);
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden h-28 w-28 rounded-full bg-cyan-300/20 blur-2xl lg:block"
      animate={{ x: position.x - 56, y: position.y - 56 }}
      transition={{ type: 'spring', stiffness: 180, damping: 28, mass: 0.35 }}
    />
  );
}
