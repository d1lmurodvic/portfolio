import { motion } from 'framer-motion'
import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiNextdotjs,
  SiNodedotjs, SiExpress, SiMongodb, SiRedux, SiGit,
  SiTailwindcss, SiFirebase, SiVite
} from 'react-icons/si'
import { RiCodeSSlashLine, RiTeamLine, RiTimeLine, RiChat3Line } from 'react-icons/ri'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { fadeUp, staggerContainer, staggerItem } from '../animations/variants'

const techSkills = [
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26', level: 95, category: 'Frontend' },
  { name: 'CSS3', icon: SiCss, color: '#1572B6', level: 90, category: 'Frontend' },
  { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', level: 85, category: 'Frontend' },
  { name: 'React', icon: SiReact, color: '#61DAFB', level: 88, category: 'Frontend' },
  { name: 'Next.js', icon: SiNextdotjs, color: '#000000', level: 78, category: 'Frontend' },
  { name: 'TailwindCSS', icon: SiTailwindcss, color: '#06B6D4', level: 92, category: 'Frontend' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#339933', level: 80, category: 'Backend' },
  { name: 'Express.js', icon: SiExpress, color: '#000000', level: 78, category: 'Backend' },
  { name: 'MongoDB', icon: SiMongodb, color: '#47A248', level: 75, category: 'Backend' },
  { name: 'Redux', icon: SiRedux, color: '#764ABC', level: 72, category: 'State' },
  { name: 'Git', icon: SiGit, color: '#F05032', level: 82, category: 'Tools' },
  { name: 'Firebase', icon: SiFirebase, color: '#FFCA28', level: 68, category: 'Tools' },
  { name: 'Vite', icon: SiVite, color: '#646CFF', level: 85, category: 'Tools' },
]

const softSkills = [
  { icon: RiTeamLine, name: 'Teamwork', desc: 'Collaborative in fast-paced environments' },
  { icon: RiChat3Line, name: 'Communication', desc: 'Clear, concise technical communicator' },
  { icon: RiTimeLine, name: 'Time Management', desc: 'Meets deadlines, prioritizes effectively' },
  { icon: RiCodeSSlashLine, name: 'Adaptability', desc: 'Flexible with new tech and frameworks' },
]

const categories = ['All', 'Frontend', 'Backend', 'State', 'Tools']

function SkillCard({ skill, index }) {
  const { ref, isVisible } = useScrollAnimation(0.1)
  const Icon = skill.icon

  const darkIconColors = { '#000000': '#e2e8f0', '#F7DF1E': '#ca8a04' }
  const displayColor = darkIconColors[skill.color] ? undefined : skill.color

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="relative p-5 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5 hover:border-blue-500/30 dark:hover:border-blue-500/20 transition-all duration-300 group overflow-hidden"
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 0%, ${skill.color}10, transparent 70%)` }}
      />

      <div className="relative flex items-center gap-4 mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${skill.color}15` }}
        >
          <Icon className="text-xl" style={{ color: displayColor || skill.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm text-slate-800 dark:text-slate-200 truncate">{skill.name}</div>
          <div className="text-xs text-slate-400 dark:text-slate-600">{skill.category}</div>
        </div>
        <div className="font-mono text-xs font-bold text-blue-500">{skill.level}%</div>
      </div>

      {/* Progress bar */}
      <div className="skill-bar">
        <motion.div
          className="skill-bar-fill"
          style={{
            background: `linear-gradient(90deg, ${skill.color}99, ${skill.color})`,
          }}
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: index * 0.05 + 0.3, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="skills" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-white dark:bg-dark-900" />

      {/* Decorative */}
      <div className="absolute top-1/2 right-0 w-96 h-96 orb orb-blue opacity-20 dark:opacity-30" />
      <div className="absolute bottom-0 left-0 w-64 h-64 orb orb-purple opacity-10 dark:opacity-20" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="font-mono text-blue-500 text-sm tracking-widest uppercase font-medium">02. Skills</span>
          <h2 className="section-heading text-slate-900 dark:text-white mt-2">
            Tech <span className="gradient-text">Arsenal</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-500 max-w-lg mx-auto">
            Tools and technologies I use to build modern, scalable web applications
          </p>
        </motion.div>

        {/* Tech Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-16">
          {techSkills.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>

        {/* Soft Skills */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          transition={{ delay: 0.4 }}
          className="text-center mb-8"
        >
          <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Soft <span className="gradient-text">Skills</span>
          </h3>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {softSkills.map(({ icon: Icon, name, desc }) => (
            <motion.div
              key={name}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/5 to-indigo-500/5 border border-blue-500/10 hover:border-blue-500/30 transition-all duration-300 text-center group"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/20 transition-colors duration-300">
                <Icon className="text-xl text-blue-500" />
              </div>
              <div className="font-semibold text-slate-800 dark:text-slate-200 mb-2">{name}</div>
              <div className="text-sm text-slate-500 dark:text-slate-500">{desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
