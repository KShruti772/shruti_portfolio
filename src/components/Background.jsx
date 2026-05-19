import { motion } from 'framer-motion';

const particles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 19) % 100}%`,
  size: 2 + (index % 5),
  delay: (index % 8) * 0.35,
  duration: 8 + (index % 7),
}));

export default function Background() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-void">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(168,85,247,.18),transparent_28%),radial-gradient(circle_at_78%_10%,rgba(34,211,238,.14),transparent_24%),radial-gradient(circle_at_50%_100%,rgba(59,130,246,.12),transparent_30%)]" />
      <div className="absolute inset-0 bg-ai-grid bg-[size:52px_52px] opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
      <motion.div
        animate={{ x: ['-8%', '8%', '-8%'], y: ['0%', '4%', '0%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-1/4 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl"
      />
      <motion.div
        animate={{ x: ['10%', '-7%', '10%'], y: ['0%', '-5%', '0%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 right-0 h-[30rem] w-[30rem] rounded-full bg-violet-500/10 blur-3xl"
      />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-cyan-200/80 shadow-[0_0_18px_rgba(46,233,255,.95)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={{ opacity: [0.15, 0.9, 0.15], y: [-8, -28, -8] }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
