import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiExternalLinkLine, RiGithubLine, RiEyeLine } from 'react-icons/ri'
import { SiReact, SiNextdotjs, SiMongodb, SiNodedotjs, SiTailwindcss, SiExpress } from 'react-icons/si'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { fadeUp, staggerContainer, staggerItem } from '../animations/variants'

const projects = [
  {
    id: 1,
    name: 'myprofy',
    tagline: 'Professional Portfolio Platform',
    description:
      'A full-featured professional portfolio platform allowing developers and creatives to showcase their work with customizable templates, project galleries, and contact forms. Built for the modern web.',
    tech: [
      { icon: SiReact, name: 'React', color: '#61DAFB' },
      { icon: SiNodedotjs, name: 'Node.js', color: '#339933' },
      { icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
      { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
    ],
    color: '#3b82f6',
    gradient: 'from-blue-500/20 to-cyan-500/10',
    category: 'Full Stack',
    status: 'Live',
    emoji: '👤',
    href: '#',
    github: '#',
  },
  {
    id: 2,
    name: 'zaporka',
    tagline: 'Smart Access Control System',
    description:
      'An intelligent gate and access control management system with real-time monitoring, user permission management, and an activity log dashboard. Modern solution for residential communities.',
    tech: [
      { icon: SiNextdotjs, name: 'Next.js', color: '#000000' },
      { icon: SiExpress, name: 'Express', color: '#000000' },
      { icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
      { icon: SiNodedotjs, name: 'Node.js', color: '#339933' },
    ],
    color: '#8b5cf6',
    gradient: 'from-purple-500/20 to-indigo-500/10',
    category: 'Full Stack',
    status: 'Live',
    emoji: '🔐',
    href: '#',
    github: '#',
  },
  {
    id: 3,
    name: 'blackphoneix',
    tagline: 'Premium Workwear E-Commerce',
    description:
      'A premium e-commerce platform for specialized protective workwear (Spej Odejda). Features product cards with 3D mouse-tracking interactions, advanced filtering, cart management, and a full checkout flow.',
    tech: [
      { icon: SiNextdotjs, name: 'Next.js', color: '#000000' },
      { icon: SiTailwindcss, name: 'Tailwind', color: '#06B6D4' },
      { icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
      { icon: SiNodedotjs, name: 'Node.js', color: '#339933' },
    ],
    color: '#f59e0b',
    gradient: 'from-amber-500/20 to-orange-500/10',
    category: 'E-Commerce',
    status: 'Live',
    emoji: '🛡️',
    href: '#',
    github: '#',
  },
]

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false)
  const { ref, isVisible } = useScrollAnimation(0.1)

  const darkTextColors = { '#000000': undefined }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative group rounded-3xl overflow-hidden cursor-pointer"
    >
      {/* Card border glow */}
      <motion.div
        className="absolute inset-0 rounded-3xl"
        animate={{
          boxShadow: hovered
            ? `0 0 0 1px ${project.color}50, 0 20px 60px ${project.color}20`
            : `0 0 0 1px rgba(148,163,184,0.2)`,
        }}
        transition={{ duration: 0.3 }}
      />

      <div className="relative bg-white dark:bg-dark-700/50 border border-slate-200/80 dark:border-white/5 rounded-3xl overflow-hidden">
        {/* Gradient header area */}
        <div className={`relative h-52 bg-gradient-to-br ${project.gradient} dark:from-dark-600/80 dark:to-dark-700/80 overflow-hidden`}>
          {/* Animated background */}
          <motion.div
            className="absolute inset-0"
            style={{ background: `radial-gradient(circle at 50% 50%, ${project.color}20, transparent 70%)` }}
            animate={{ scale: hovered ? 1.5 : 1, opacity: hovered ? 1 : 0.5 }}
            transition={{ duration: 0.5 }}
          />

          {/* Grid pattern */}
          <div className="absolute inset-0 grid-bg opacity-30" />

          {/* Main emoji / icon */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ scale: hovered ? 1.1 : 1, y: hovered ? -5 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="text-8xl opacity-40 select-none">{project.emoji}</div>
          </motion.div>

          {/* Category + Status badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/80 dark:bg-dark-900/80 backdrop-blur-sm text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-white/10">
              {project.category}
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1 bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              {project.status}
            </span>
          </div>

          {/* Hover overlay with links */}
          <AnimatePresence>
            {hovered && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center gap-4 bg-black/20 dark:bg-black/40 backdrop-blur-sm"
              >
                <motion.a
                  href={project.href}
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.05 }}
                  className="w-11 h-11 rounded-xl bg-white dark:bg-dark-800 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <RiEyeLine className="text-lg text-slate-700 dark:text-slate-300" />
                </motion.a>
                <motion.a
                  href={project.github}
                  initial={{ scale: 0, rotate: 10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.1 }}
                  className="w-11 h-11 rounded-xl bg-white dark:bg-dark-800 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <RiGithubLine className="text-lg text-slate-700 dark:text-slate-300" />
                </motion.a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Card content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-1">
                {project.name}
              </h3>
              <p className="text-sm font-medium" style={{ color: project.color }}>
                {project.tagline}
              </p>
            </div>
            <motion.a
              href={project.href}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-200 dark:border-white/10 hover:border-blue-500/50 transition-colors"
            >
              <RiExternalLinkLine className="text-sm text-slate-400 dark:text-slate-600" />
            </motion.a>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-5 line-clamp-2">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex items-center gap-2 flex-wrap">
            {project.tech.map(({ icon: Icon, name, color }) => (
              <div
                key={name}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-50 dark:bg-white/5 border border-slate-200/60 dark:border-white/5"
              >
                <Icon
                  className="text-sm"
                  style={{ color: color === '#000000' ? undefined : color }}
                />
                <span className="text-slate-600 dark:text-slate-400">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="projects" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-slate-50/80 dark:bg-dark-800/50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      {/* Orbs */}
      <div className="absolute top-10 right-10 w-80 h-80 orb orb-blue opacity-20 dark:opacity-30" />
      <div className="absolute bottom-10 left-10 w-60 h-60 orb orb-purple opacity-15 dark:opacity-20" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="font-mono text-blue-500 text-sm tracking-widest uppercase font-medium">05. Projects</span>
          <h2 className="section-heading text-slate-900 dark:text-white mt-2">
            Built With <span className="gradient-text">Passion</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-500 max-w-lg mx-auto">
            Real-world applications that solve real problems
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-12"
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-white/60 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400 hover:border-blue-500/50 transition-all duration-300 font-medium"
          >
            <RiGithubLine className="text-xl" />
            View All on GitHub
            <RiExternalLinkLine className="text-sm opacity-60" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
