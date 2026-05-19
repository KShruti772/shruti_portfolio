import { motion } from 'framer-motion';
import Section from './Section';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools, languages, and builder instincts.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.article
              key={skill.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.035 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-panel group rounded-2xl p-5"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-100 transition group-hover:border-cyan-200/50 group-hover:bg-cyan-300/15">
                    <Icon size={22} />
                  </span>
                  <h3 className="font-bold text-white">{skill.name}</h3>
                </div>
                <span className="text-sm font-semibold text-cyan-100">{skill.level}%</span>
              </div>
              <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.1 + index * 0.03, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-violet-400 shadow-[0_0_18px_rgba(46,233,255,.55)]"
                />
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}
