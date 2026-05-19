import { BrainCircuit, Code2, Lightbulb, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import Section from './Section';
import { profileImage } from '../generated/profileImage';

const highlights = [
  { icon: BrainCircuit, label: 'Generative AI', text: 'Exploring chatbots, AI tools, and prompt-led product ideas.' },
  { icon: Code2, label: 'Full Stack', text: 'Building interfaces with React while growing backend and Firebase skills.' },
  { icon: Lightbulb, label: 'Social Impact', text: 'Interested in smart city, safety, and public service technology.' },
  { icon: Zap, label: 'Fast Builder', text: 'Comfortable learning quickly through workshops, hackathons, and prototypes.' },
];

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="A student developer building toward useful AI.">
      <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-panel relative overflow-hidden rounded-[1.75rem] p-4"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-violet-500/15" />
          <div className="relative overflow-hidden rounded-[1.25rem]">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Shruti Mahesh Kondabathula portrait"
                className="aspect-[4/5] w-full object-cover object-center"
                loading="lazy"
              />
            ) : (
              <div className="grid aspect-[4/5] place-items-center bg-white/10">
                <span className="gradient-text text-6xl font-black">SMK</span>
              </div>
            )}
          </div>
        </motion.div>

        <div>
          <div className="glass-panel rounded-[1.75rem] p-6 sm:p-8">
            <p className="text-lg leading-8 text-white/70">
              Shruti Mahesh Kondabathula is a student developer with a growing focus on
              Generative AI, full stack development, and fast-moving hackathon prototypes. She has
              built chatbot projects, participated in AI workshops, and continues to explore how
              modern tools can turn ideas into working products.
            </p>
            <p className="mt-5 text-lg leading-8 text-white/70">
              Her interests span C, C++, C#, React, Firebase, and AI-assisted development, with a
              clear passion for solving real-world problems. From smart city concepts like waste
              intelligence to emergency response platforms, her work is shaped by practical impact,
              continuous learning, and professional growth toward internships and opportunities.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08, duration: 0.55 }}
                  className="glass-panel rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40"
                >
                  <Icon className="mb-4 text-cyan-200" size={24} />
                  <h3 className="text-base font-bold text-white">{item.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/60">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
