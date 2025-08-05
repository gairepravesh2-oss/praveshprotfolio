"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Brain, Code, Cloud, Users, TrendingUp } from "lucide-react"

const skillCategories = [
  {
    icon: Brain,
    category: "AI/ML",
    color: "from-purple-400 to-pink-400",
    skills: [
      { name: "Python", level: 95 },
      { name: "TensorFlow", level: 90 },
      { name: "PyTorch", level: 85 },
      { name: "Scikit-learn", level: 90 },
      { name: "NLP", level: 85 },
      { name: "Computer Vision", level: 80 },
    ],
  },
  {
    icon: Code,
    category: "Web Dev",
    color: "from-blue-400 to-cyan-400",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "Node.js", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "GraphQL", level: 75 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    icon: Cloud,
    category: "Cloud",
    color: "from-green-400 to-emerald-400",
    skills: [
      { name: "AWS", level: 85 },
      { name: "Azure", level: 80 },
      { name: "Docker", level: 85 },
      { name: "Kubernetes", level: 75 },
      { name: "CI/CD", level: 80 },
    ],
  },
  {
    icon: Users,
    category: "Soft Skills",
    color: "from-orange-400 to-red-400",
    skills: [
      { name: "Agile", level: 90 },
      { name: "Collaboration", level: 95 },
      { name: "Problem Solving", level: 95 },
      { name: "Communication", level: 85 },
    ],
  },
]

function AnimatedCircle({ percentage, delay, color }: { percentage: number; delay: number; color: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        const interval = setInterval(() => {
          setCount((prev) => {
            if (prev >= percentage) {
              clearInterval(interval)
              return percentage
            }
            return prev + 1
          })
        }, 20)
        return () => clearInterval(interval)
      }, delay)
      return () => clearTimeout(timer)
    }
  }, [isInView, percentage, delay])

  const circumference = 2 * Math.PI * 45
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (count / 100) * circumference

  return (
    <div ref={ref} className="relative w-24 h-24">
      <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="currentColor"
          strokeWidth="6"
          fill="transparent"
          className="text-slate-200 dark:text-slate-700"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          stroke="url(#gradient)"
          strokeWidth="6"
          fill="transparent"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f0ff" />
            <stop offset="100%" stopColor="#0a192f" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-navy-900 dark:text-white">{count}%</span>
      </div>
    </div>
  )
}

export default function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-cyan-400/10 to-navy-900/10 rounded-full border border-cyan-400/20 backdrop-blur-sm mb-6"
        >
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-400 font-medium">Technical Expertise</span>
        </motion.div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-navy-900 to-slate-700 dark:from-white dark:to-cyan-400 bg-clip-text text-transparent mb-4">
          Skills & Expertise
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
          A comprehensive overview of my technical skills and proficiency levels across different domains
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 dark:border-slate-700 group"
          >
            <div className="flex items-center mb-6">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className={`p-3 bg-gradient-to-r ${category.color} rounded-xl mr-3 shadow-lg`}
              >
                <category.icon className="w-6 h-6 text-white" />
              </motion.div>
              <h3 className="text-xl font-bold text-navy-900 dark:text-white group-hover:text-cyan-400 transition-colors">
                {category.category}
              </h3>
            </div>

            <div className="space-y-4">
              {category.skills.map((skill, skillIndex) => (
                <motion.div key={skill.name} className="flex items-center justify-between" whileHover={{ x: 5 }}>
                  <span className="text-slate-600 dark:text-slate-300 font-medium">{skill.name}</span>
                  <AnimatedCircle
                    percentage={skill.level}
                    delay={categoryIndex * 200 + skillIndex * 100}
                    color={category.color}
                  />
                </motion.div>
              ))}
            </div>

            {/* Decorative gradient border */}
            <motion.div
              className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: `linear-gradient(135deg, rgba(0, 240, 255, 0.1) 0%, rgba(10, 25, 47, 0.1) 100%)`,
                filter: "blur(20px)",
                transform: "scale(1.1)",
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
