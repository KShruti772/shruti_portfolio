import { motion } from 'framer-motion';
import Section from './Section';
import { achievements } from '../data/portfolio';

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Learning in public, building with purpose.">
      <div className="relative">
        <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-300 via-violet-400 to-transparent md:block" />
        <div className="grid gap-5">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="glass-panel relative rounded-[1.35rem] p-5 md:ml-16 md:p-6"
              >
                <div className="absolute -left-[4.35rem] top-6 hidden h-12 w-12 place-items-center rounded-2xl border border-cyan-300/30 bg-black/80 text-cyan-100 shadow-glow md:grid">
                  <Icon size={22} />
                </div>
                <div className="flex gap-4 md:hidden">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-100">
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-black text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-white/60">{item.description}</p>
                  </div>
                </div>
                <div className="hidden md:block">
                  <h3 className="text-xl font-black text-white">{item.title}</h3>
                  <p className="mt-2 text-base leading-7 text-white/60">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
