import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-void"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, pointerEvents: 'none' }}
      transition={{ delay: 1.25, duration: 0.65, ease: 'easeInOut' }}
    >
      <div className="relative grid place-items-center">
        <motion.div
          className="absolute h-32 w-32 rounded-full border border-cyan-300/30"
          animate={{ scale: [0.8, 1.35], opacity: [0.7, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, ease: 'easeOut' }}
        />
        <motion.div
          className="absolute h-20 w-20 rounded-full border border-violet-300/40"
          animate={{ rotate: 360 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
        />
        <div className="glass-panel grid h-24 w-24 place-items-center rounded-[1.6rem]">
          <span className="gradient-text text-2xl font-black">SMK</span>
        </div>
      </div>
    </motion.div>
  );
}
