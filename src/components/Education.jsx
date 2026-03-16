import { motion } from 'framer-motion'
import { RiGraduationCapLine, RiBookOpenLine, RiAwardLine, RiCheckLine } from 'react-icons/ri'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { fadeUp, staggerContainer, staggerItem } from '../animations/variants'

const learnings = [
  'HTML, CSS, JavaScript Fundamentals',
  'React & Next.js Framework',
  'Node.js & Express.js Backend',
  'MongoDB Database Design',
  'Git Version Control',
  'Responsive & Mobile-First Design',
  'REST API Development',
  'Project Management & Teamwork',
]

const languages = [
  { lang: 'Uzbek', level: 'Fluent (Native)', percent: 100, color: '#3b82f6' },
  { lang: 'English', level: 'Fluent (Professional)', percent: 85, color: '#8b5cf6' },
  { lang: 'Russian', level: 'Learning...', percent: 30, color: '#06b6d4' },
]

export default function Education() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="education" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-white dark:bg-dark-900" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] orb orb-blue opacity-10 dark:opacity-20" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="font-mono text-blue-500 text-sm tracking-widest uppercase font-medium">04. Education</span>
          <h2 className="section-heading text-slate-900 dark:text-white mt-2">
            Learning <span className="gradient-text">Path</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Education Card */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="relative p-8 rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white overflow-hidden shadow-2xl shadow-blue-500/30">
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-1/4 translate-x-1/4" />
              <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-black/10 translate-y-1/4 -translate-x-1/4" />
              <div className="absolute top-8 right-8">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <RiGraduationCapLine className="text-5xl text-white/20" />
                </motion.div>
              </div>

              <div className="relative">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/20 text-xs font-medium mb-4 backdrop-blur-sm">
                  <RiBookOpenLine className="text-sm" />
                  2023 – 2025
                </div>
                <h3 className="font-display text-2xl font-bold mb-1">Programming Language</h3>
                <p className="text-blue-100 font-semibold mb-4">Mars IT School · Tashkent, Uzbekistan</p>
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  Completed a comprehensive full-stack development program at one of the most
                  prestigious IT schools in Uzbekistan with 7+ branches across Tashkent.
                  Mastered modern web technologies from the ground up.
                </p>

                <div className="grid grid-cols-2 gap-3">
                  {learnings.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isVisible ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.06 + 0.4 }}
                      className="flex items-center gap-2 text-sm text-white/80"
                    >
                      <RiCheckLine className="text-green-300 flex-shrink-0 text-sm" />
                      {item}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            transition={{ delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            {/* Achievement */}
            <div className="p-6 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-blue-500/10 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <RiAwardLine className="text-xl text-amber-500" />
                </div>
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white text-sm">Achievement</div>
                  <div className="text-xs text-slate-500">Mars IT</div>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Passed competitive entry tests at just 16 years old. Among the youngest to join Mars IT
                as an intern and progress to Tutor within 7 months.
              </p>
            </div>

            {/* Languages */}
            <div className="p-6 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-blue-500/10 shadow-sm flex-1">
              <p className="text-xs font-mono text-blue-500 font-medium tracking-widest uppercase mb-5">Languages</p>
              <div className="space-y-5">
                {languages.map((lang, i) => (
                  <div key={lang.lang}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-300">{lang.lang}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-500">{lang.level}</span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${lang.color}99, ${lang.color})` }}
                        initial={{ width: 0 }}
                        animate={isVisible ? { width: `${lang.percent}%` } : { width: 0 }}
                        transition={{ duration: 1.2, delay: i * 0.15 + 0.5 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
