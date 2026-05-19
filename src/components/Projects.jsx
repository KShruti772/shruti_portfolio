import { useMemo, useState } from 'react';
import { ExternalLink, Filter, Github, Sparkles } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Section from './Section';
import { projects } from '../data/portfolio';

const filters = ['All', 'AI/ML', 'Web Apps', 'Data Science', 'Social Impact'];

const projectStats = [
  { value: '6', label: 'Projects Built' },
  { value: '3+', label: 'Hackathons Participated' },
  { value: '15+', label: 'Technologies Learned' },
  { value: '4', label: 'AI Projects' },
];

const gridCells = Array.from({ length: 126 }, (_, index) => ({
  id: index,
  opacity: [0.08, 0.14, 0.2, 0.3, 0.42][index % 5],
  delay: (index % 13) * 0.12,
}));

function ContributionGrid() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(46,233,255,.16),transparent_28%),radial-gradient(circle_at_85%_30%,rgba(168,85,247,.16),transparent_26%)]" />
      <div className="absolute inset-0 grid grid-cols-9 gap-2 p-5 opacity-50 sm:grid-cols-[repeat(14,minmax(0,1fr))] lg:grid-cols-[repeat(18,minmax(0,1fr))]">
        {gridCells.map((cell) => (
          <motion.span
            key={cell.id}
            className="aspect-square rounded-[0.32rem] border border-cyan-300/10 bg-cyan-300/20"
            animate={{
              opacity: [cell.opacity, Math.min(cell.opacity + 0.38, 0.72), cell.opacity],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              delay: cell.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/80" />
    </div>
  );
}

function ProjectBanner({ project, featured = false }) {
  const Icon = project.icon;

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${project.gradient} ${featured ? 'h-60' : 'h-48'}`}>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,.24)_0,transparent_28%,rgba(0,0,0,.35)_100%)]" />
      <div className="absolute inset-0 bg-ai-grid bg-[size:30px_30px] opacity-30" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/25"
      />
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-6 grid h-20 w-20 place-items-center rounded-3xl border border-white/25 bg-black/25 text-white shadow-[0_0_34px_rgba(255,255,255,.18)] backdrop-blur-xl"
      >
        <Icon size={featured ? 42 : 34} />
      </motion.div>
      <div className="absolute bottom-6 right-6 text-right">
        <p className="text-xs font-black uppercase tracking-[0.28em] text-white/70">Project Banner</p>
        <p className="mt-1 text-lg font-black text-white">{project.title}</p>
      </div>
      {project.featured && (
        <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/30 px-3 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-white backdrop-blur">
          <Sparkles size={14} />
          Featured
        </span>
      )}
    </div>
  );
}

function ProjectCard({ project, index, featured = false }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 160,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 160,
    damping: 18,
  });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.65, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      className={`project-card group ${featured ? 'lg:min-h-[38rem]' : 'min-h-[33rem]'}`}
    >
      <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-cyan-300/0 via-cyan-300/0 to-violet-400/0 opacity-0 transition duration-500 group-hover:from-cyan-300/10 group-hover:to-violet-400/10 group-hover:opacity-100" />
      <div className="relative flex h-full flex-col overflow-hidden rounded-[1.45rem]" style={{ transform: 'translateZ(34px)' }}>
        <ProjectBanner project={project} featured={featured} />

        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.24em] text-cyan-100/75">
                {project.category}
              </p>
              <h3 className="mt-3 text-2xl font-black text-white sm:text-3xl">{project.title}</h3>
            </div>
          </div>

          <p className="mt-4 flex-1 text-sm leading-7 text-white/60">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-bold text-white/70">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href={project.github} target="_blank" rel="noreferrer" className="project-button">
              <Github size={17} />
              View Source Code
            </a>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="project-button project-button-live">
                <ExternalLink size={17} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const featuredProjects = useMemo(() => projects.filter((project) => project.featured), []);
  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects;
    return projects.filter((project) => project.filters.includes(activeFilter));
  }, [activeFilter]);

  return (
    <Section id="projects" eyebrow="Projects" title="Featured builds with AI, impact, and product thinking.">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,.08)] sm:p-6">
        <ContributionGrid />
        <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projectStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.06 }}
              className="rounded-2xl border border-white/10 bg-black/40 p-5 backdrop-blur-xl"
            >
              <p className="gradient-text text-4xl font-black">{stat.value}</p>
              <p className="mt-2 text-xs font-black uppercase tracking-[0.22em] text-white/50">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-100/70">
              Featured Projects
            </p>
            <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              Recruiter-ready highlights
            </h3>
          </div>
        </div>

        <div className="-mx-5 flex snap-x gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {featuredProjects.map((project, index) => (
            <div key={project.title} className="w-[86vw] shrink-0 snap-center sm:w-[29rem] lg:w-auto">
              <ProjectCard project={project} index={index} featured />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.28em] text-cyan-100/70">
              Project Explorer
            </p>
            <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              Filter by domain
            </h3>
          </div>

          <div className="flex max-w-full gap-2 overflow-x-auto rounded-full border border-white/10 bg-black/40 p-2 backdrop-blur-xl">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-black transition ${
                  activeFilter === filter
                    ? 'bg-cyan-300 text-black shadow-[0_0_26px_rgba(46,233,255,.32)]'
                    : 'text-white/60 hover:bg-white/10 hover:text-cyan-100'
                }`}
              >
                {filter === activeFilter && <Filter size={15} />}
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
