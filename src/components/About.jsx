import { motion } from 'framer-motion'
import { RiMapPinLine, RiCalendarLine, RiBriefcaseLine, RiGraduationCapLine } from 'react-icons/ri'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { fadeUp, fadeLeft, fadeRight, staggerContainer, staggerItem } from '../animations/variants'

const facts = [
  { icon: RiMapPinLine, label: 'Location', value: 'Yunusobod, Tashkent, UZ' },
  { icon: RiCalendarLine, label: 'Age', value: '18 years old' },
  { icon: RiBriefcaseLine, label: 'Role', value: 'Tutor @ Mars IT' },
  { icon: RiGraduationCapLine, label: 'Education', value: 'Mars IT School' },
]

const highlights = [
  { number: '16', desc: 'Age when joined Mars IT' },
  { number: '7mo', desc: 'Intern experience' },
  { number: '2025', desc: 'Promoted to Tutor' },
  { number: '∞', desc: 'Passion for code' },
]

export default function About() {
  const { ref, isVisible } = useScrollAnimation(0.15)

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-50/80 dark:bg-dark-800/50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="font-mono text-blue-500 text-sm tracking-widest uppercase font-medium">01. About</span>
          <h2 className="section-heading text-slate-900 dark:text-white mt-2">
            Who I <span className="gradient-text">Am</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-500 max-w-xl mx-auto">
            A young developer building real solutions in the heart of Tashkent
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Avatar + decorative */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
            className="relative flex justify-center"
          >
            <div className="relative">
              {/* Decorative rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[-20px] rounded-full border border-dashed border-blue-500/20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[-40px] rounded-full border border-dashed border-blue-500/10"
              />

              {/* Avatar placeholder */}
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden border-4 border-white dark:border-dark-700 shadow-2xl shadow-blue-500/20">
                <div className="w-full h-full bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-display text-7xl font-bold text-white/20 leading-none">XS</div>
                    <div className="font-display text-xl font-bold text-white mt-2">Sardor</div>
                    <div className="font-mono text-xs text-blue-200/70 mt-1">MERN Dev</div>
                  </div>
                </div>
                {/* Shimmer effect */}
                <div className="absolute inset-0 shimmer-bg pointer-events-none" />
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-4 -top-4 sm:-right-8 px-3 py-2 rounded-xl bg-white dark:bg-dark-700 shadow-xl border border-slate-100 dark:border-blue-500/10 text-center"
              >
                <div className="font-display text-lg font-bold text-blue-500">2+</div>
                <div className="text-xs text-slate-500 dark:text-slate-500">Years</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -left-4 -bottom-4 sm:-left-8 px-3 py-2 rounded-xl bg-white dark:bg-dark-700 shadow-xl border border-slate-100 dark:border-blue-500/10 flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">Available</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate={isVisible ? 'visible' : 'hidden'}
          >
            <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Hey there! I'm Sardor, a MERN Stack developer born and raised in Tashkent, Uzbekistan.
              I began my journey in technology at just <span className="text-blue-500 font-semibold">16 years old</span>,
              when I joined Mars IT Company after passing their competitive entry tests.
            </p>
            <p className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              After 7 months as an intern building my foundations, I was promoted to
              <span className="text-blue-500 font-semibold"> Tutor</span> in October 2025 — where I
              now help others learn the same skills that changed my path. My goal is to become a
              Mentor and Team Lead, leading teams building products that matter.
            </p>

            {/* Facts grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-white/60 dark:bg-white/5 border border-slate-200/60 dark:border-white/5">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="text-sm text-blue-500" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 dark:text-slate-600">{label}</div>
                    <div className="text-sm font-medium text-slate-800 dark:text-slate-300">{value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
              <span className="font-mono text-sm text-blue-500 font-medium">contact:</span>
              <span className="font-mono text-sm text-slate-700 dark:text-slate-300">+998 (77) 090-22-26</span>
            </div>
          </motion.div>
        </div>

        {/* Highlight numbers */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-20"
        >
          {highlights.map((item) => (
            <motion.div
              key={item.number}
              variants={staggerItem}
              className="text-center p-6 rounded-2xl bg-white/60 dark:bg-white/[0.03] border border-slate-200/60 dark:border-white/5 hover:border-blue-500/30 transition-all duration-300 group"
            >
              <div className="font-display text-3xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">
                {item.number}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-500">{item.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
