import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { RiArrowDownLine, RiGithubLine, RiLinkedinLine, RiMailLine, RiDownloadLine } from 'react-icons/ri'
import { SiMongodb, SiExpress, SiReact, SiNodedotjs } from 'react-icons/si'
import { fadeUp, staggerContainer, staggerItem } from '../animations/variants'

const roles = ['MERN Stack Developer', 'Full Stack Engineer', 'React Specialist', 'Tutor & Mentor']

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '3+', label: 'Projects Built' },
  { value: '7mo', label: 'Internship' },
  { value: '18', label: 'Age' },
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const currentRole = roles[roleIndex]

    const type = () => {
      if (!isDeleting) {
        if (displayText.length < currentRole.length) {
          setDisplayText(currentRole.slice(0, displayText.length + 1))
          timeoutRef.current = setTimeout(type, 80)
        } else {
          timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(displayText.slice(0, -1))
          timeoutRef.current = setTimeout(type, 40)
        } else {
          setIsDeleting(false)
          setRoleIndex((i) => (i + 1) % roles.length)
        }
      }
    }

    timeoutRef.current = setTimeout(type, 100)
    return () => clearTimeout(timeoutRef.current)
  }, [displayText, isDeleting, roleIndex])

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900" />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-60 dark:opacity-100" />

      {/* Floating orbs */}
      <div className="orb orb-blue w-[600px] h-[600px] top-[-100px] right-[-100px] opacity-40 dark:opacity-60" />
      <div className="orb orb-purple w-[400px] h-[400px] bottom-[0px] left-[-50px] opacity-30 dark:opacity-40 animation-delay-200" />
      <div className="orb orb-cyan w-[300px] h-[300px] top-[40%] left-[40%] opacity-20 dark:opacity-30 animation-delay-400" />

      {/* MERN icons floating */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[20%] right-[10%] hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl bg-white dark:bg-dark-700 shadow-xl border border-slate-100 dark:border-blue-500/10"
      >
        <SiMongodb className="text-2xl text-green-500" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-[30%] left-[8%] hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl bg-white dark:bg-dark-700 shadow-xl border border-slate-100 dark:border-blue-500/10"
      >
        <SiReact className="text-2xl text-cyan-400" />
      </motion.div>
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-[25%] right-[8%] hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl bg-white dark:bg-dark-700 shadow-xl border border-slate-100 dark:border-blue-500/10"
      >
        <SiNodedotjs className="text-2xl text-green-600" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 8, 0], rotate: [0, -3, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute bottom-[30%] left-[12%] hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl bg-white dark:bg-dark-700 shadow-xl border border-slate-100 dark:border-blue-500/10"
      >
        <SiExpress className="text-2xl text-slate-700 dark:text-slate-300" />
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Available for opportunities
          </motion.div>

          {/* Name */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mb-4"
          >
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-slate-900 dark:text-white leading-none tracking-tight">
              Xojimurodov
            </h1>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tight gradient-text">
              Sardor
            </h1>
          </motion.div>

          {/* Typing role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-2 mb-6 h-8"
          >
            <span className="font-mono text-lg md:text-xl text-blue-500 font-semibold">&gt;_</span>
            <span className="font-mono text-lg md:text-xl text-slate-700 dark:text-slate-300">
              {displayText}
            </span>
            <span className="w-0.5 h-6 bg-blue-500 animate-pulse" />
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="max-w-xl text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-10"
          >
            18-year-old developer from Tashkent building modern web applications.
            Intern turned Tutor at Mars IT Company, passionate about clean code and great UX.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 mb-14"
          >
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(59,130,246,0.4)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              View My Work
              <RiArrowDownLine className="text-lg" />
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="btn-ghost"
            >
              <RiDownloadLine className="text-lg" />
              Download CV
            </motion.a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-4 mb-16"
          >
            {[
              { icon: RiGithubLine, label: 'GitHub', href: 'https://github.com' },
              { icon: RiLinkedinLine, label: 'LinkedIn', href: 'https://linkedin.com' },
              { icon: RiMailLine, label: 'Email', href: 'mailto:xojimurodovsardor77@gmail.com' },
            ].map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 bg-slate-100 dark:bg-white/5 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all duration-200 border border-slate-200 dark:border-white/5 hover:border-blue-300 dark:hover:border-blue-500/30"
                title={label}
              >
                <Icon className="text-lg" />
              </motion.a>
            ))}
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-2xl"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={staggerItem}
                className="p-4 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200/60 dark:border-white/5 backdrop-blur-sm text-center"
              >
                <div className="font-display text-2xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-xs text-slate-500 dark:text-slate-500 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 dark:text-slate-600 hover:text-blue-500 dark:hover:text-blue-400 transition-colors group"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <RiArrowDownLine className="text-xl" />
        </motion.div>
      </motion.button>
    </section>
  )
}
