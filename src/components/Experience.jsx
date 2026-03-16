import { motion } from 'framer-motion'
import { RiBriefcaseLine, RiStarLine, RiArrowRightLine } from 'react-icons/ri'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { fadeUp, fadeLeft, fadeRight } from '../animations/variants'

const milestones = [
  {
    icon: '🚀',
    title: 'Started as Intern',
    date: 'Early 2024',
    desc: 'Joined Mars IT Company at age 16 after passing competitive entry tests. Began my professional journey.',
    color: '#3b82f6',
  },
  {
    icon: '⚡',
    title: '7 Months of Growth',
    date: '2024',
    desc: 'Worked on real projects, sharpened hard skills in MERN stack and improved communication and teamwork.',
    color: '#8b5cf6',
  },
  {
    icon: '🎓',
    title: 'Promoted to Tutor',
    date: 'October 2025',
    desc: 'Recognised for performance and promoted. Now teaching the next generation of developers at Mars IT.',
    color: '#06b6d4',
  },
  {
    icon: '🎯',
    title: 'Next: Mentor & Team Lead',
    date: 'Future Goal',
    desc: 'Working toward leadership role — guiding teams and building impactful products at scale.',
    color: '#10b981',
    isFuture: true,
  },
]

const responsibilities = [
  'Teaching programming fundamentals to new learners',
  'Mentoring interns through real project work',
  'Building and maintaining web applications with the MERN stack',
  'Collaborating with senior developers on production code',
  'Conducting code reviews and providing technical feedback',
  'Adapting curriculum to match modern industry standards',
]

export default function Experience() {
  const { ref, isVisible } = useScrollAnimation(0.1)

  return (
    <section id="experience" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-50/80 dark:bg-dark-800/50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="font-mono text-blue-500 text-sm tracking-widest uppercase font-medium">03. Experience</span>
          <h2 className="section-heading text-slate-900 dark:text-white mt-2">
            Work <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-500 max-w-lg mx-auto">
            From a curious 16-year-old intern to a professional developer and tutor
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left: Company card */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            className="lg:col-span-2"
          >
            <div className="sticky top-28">
              <div className="p-6 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-blue-500/10 shadow-lg shadow-slate-100 dark:shadow-none mb-6">
                {/* Company header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/25">
                    <RiBriefcaseLine className="text-2xl text-white" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      Mars IT Company
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-500">Tashkent, Uzbekistan</p>
                  </div>
                </div>

                {/* Career path */}
                <div className="mb-6">
                  <p className="text-xs font-mono text-blue-500 font-medium tracking-widest uppercase mb-3">Career Path</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    {['Intern', 'Tutor', 'Mentor', 'Team Lead'].map((role, i, arr) => (
                      <span key={role} className="flex items-center gap-2">
                        <span className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                          i === 0 ? 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400' :
                          i === 1 ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30' :
                          'bg-slate-100 dark:bg-white/5 text-slate-400 dark:text-slate-600 border border-dashed border-slate-300 dark:border-slate-700'
                        }`}>
                          {i === 1 && <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 mr-1.5 animate-pulse" />}
                          {role}
                        </span>
                        {i < arr.length - 1 && (
                          <RiArrowRightLine className="text-slate-400 dark:text-slate-600 text-xs flex-shrink-0" />
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Duration badge */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-blue-500/5 border border-blue-500/10">
                  <span className="text-sm text-slate-600 dark:text-slate-400">Joined</span>
                  <span className="font-mono text-sm font-bold text-blue-500">2024</span>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="p-6 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-blue-500/10">
                <p className="text-xs font-mono text-blue-500 font-medium tracking-widest uppercase mb-4">Responsibilities</p>
                <ul className="space-y-2">
                  {responsibilities.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400">
                      <RiStarLine className="text-blue-500 text-sm mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Right: Timeline */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            className="lg:col-span-3"
          >
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-8 bottom-8 w-px bg-gradient-to-b from-blue-500/50 via-blue-500/20 to-transparent" />

              <div className="space-y-8">
                {milestones.map((item, i) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 30 }}
                    animate={isVisible ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.15 + 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative pl-16 ${item.isFuture ? 'opacity-50' : ''}`}
                  >
                    {/* Icon dot */}
                    <div
                      className="absolute left-0 top-0 w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg"
                      style={{ background: `${item.color}20`, border: `1px solid ${item.color}30` }}
                    >
                      {item.icon}
                    </div>

                    {/* Card */}
                    <div className={`p-5 rounded-2xl bg-white dark:bg-white/[0.03] border transition-all duration-300 hover:border-blue-500/30 dark:hover:border-blue-500/20 ${
                      item.isFuture
                        ? 'border-dashed border-slate-300 dark:border-slate-700'
                        : 'border-slate-200 dark:border-white/5 shadow-sm'
                    }`}>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-display font-bold text-slate-900 dark:text-white">{item.title}</h4>
                        <span
                          className="text-xs font-mono font-medium px-2.5 py-1 rounded-lg"
                          style={{ background: `${item.color}15`, color: item.color }}
                        >
                          {item.date}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
                      {item.isFuture && (
                        <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-600">
                          <div className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
                          In progress...
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
