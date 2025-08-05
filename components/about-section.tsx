"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { GraduationCap, Building2, Code, Award, Users, Target } from "lucide-react"

const achievements = [
  {
    icon: Award,
    number: "50+",
    label: "Projects Completed",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Users,
    number: "25+",
    label: "Happy Clients",
    color: "from-teal-500 to-cyan-500",
  },
  {
    icon: Code,
    number: "3+",
    label: "Years Experience",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Target,
    number: "100%",
    label: "Success Rate",
    color: "from-blue-500 to-indigo-500",
  },
]

const highlights = [
  {
    icon: GraduationCap,
    title: "BSc.IT Student",
    subtitle: "The British College",
    description: "Pursuing advanced studies in Information Technology with focus on AI and software engineering.",
  },
  {
    icon: Building2,
    title: "Founder & CEO",
    subtitle: "Primesoft Technology",
    description: "Leading innovative tech solutions and building scalable applications for global clients.",
  },
  {
    icon: Code,
    title: "Full-Stack Developer",
    subtitle: "Modern Technologies",
    description: "Expert in React, Next.js, Node.js, Python, and cutting-edge AI/ML frameworks.",
  },
]

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div ref={ref} className="space-y-20">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full border border-emerald-500/20 backdrop-blur-sm mb-6"
          >
            <Users className="w-4 h-4 text-emerald-500" />
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">Get to know me</span>
          </motion.div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-slate-900 via-emerald-800 to-teal-800 dark:from-white dark:via-emerald-300 dark:to-teal-300 bg-clip-text text-transparent mb-6">
            About Me
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Passionate about creating intelligent solutions that make a real impact in the world
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-8"
          >
            <div className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                I'm a passionate AI and Full-Stack Developer currently pursuing my{" "}
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  BSc.IT from The British College
                </span>
                . My journey in technology has been driven by an insatiable curiosity and a relentless pursuit of
                innovation.
              </p>

              <p>
                As the{" "}
                <span className="font-semibold text-teal-600 dark:text-teal-400">
                  Founder and CEO of Primesoft Technology
                </span>
                , I lead a dynamic team in delivering cutting-edge solutions that transform businesses globally. We
                specialize in AI-powered applications, scalable web solutions, and comprehensive software development.
              </p>

              <p>
                My expertise spans across machine learning, cloud computing, and modern web development, allowing me to
                bridge the gap between cutting-edge research and practical applications that users love.
              </p>
            </div>

            {/* Highlights */}
            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                  className="flex items-start space-x-4 p-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-emerald-200/20 dark:border-emerald-800/20 hover:shadow-lg transition-all duration-300"
                >
                  <div className="p-3 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-xl">
                    <highlight.icon className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{highlight.title}</h3>
                    <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-1">
                      {highlight.subtitle}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300">{highlight.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Photo Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative flex justify-center"
          >
            <div className="relative w-96 h-96">
              {/* Animated background rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-300/30 dark:border-emerald-700/30"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                className="absolute inset-4 rounded-full border border-teal-300/20 dark:border-teal-700/20"
              />

              {/* Main photo container */}
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-8 bg-gradient-to-br from-white to-slate-100 dark:from-slate-700 dark:to-slate-800 rounded-3xl shadow-2xl overflow-hidden border-4 border-emerald-400/20"
              >
                <div className="w-full h-full relative">
                  <Image
                    src="/pravesh.jpg"
                    alt="Pravesh Gaire - Professional Photo"
                    fill
                    className="object-cover object-center"
                    priority
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 via-transparent to-transparent" />
                </div>
              </motion.div>

              {/* Floating elements */}
              <motion.div
                animate={{
                  y: [-15, 15, -15],
                  rotate: [0, 10, 0],
                }}
                transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl backdrop-blur-sm border border-emerald-500/30 flex items-center justify-center shadow-lg"
              >
                <Code className="w-8 h-8 text-emerald-500" />
              </motion.div>

              <motion.div
                animate={{
                  y: [15, -15, 15],
                  rotate: [0, -10, 0],
                }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
                className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-2xl backdrop-blur-sm border border-teal-500/30 flex items-center justify-center shadow-lg"
              >
                <GraduationCap className="w-8 h-8 text-teal-500" />
              </motion.div>

              <motion.div
                animate={{
                  x: [-10, 10, -10],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
                className="absolute top-1/2 -right-6 w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full backdrop-blur-sm border border-cyan-500/30 flex items-center justify-center shadow-lg"
              >
                <Building2 className="w-6 h-6 text-cyan-500" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group text-center p-8 bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200/50 dark:border-slate-700/50"
            >
              <div
                className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${achievement.color} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                <achievement.icon className="w-8 h-8 text-white" />
              </div>
              <div
                className={`text-3xl font-bold bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent mb-2`}
              >
                {achievement.number}
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-300 font-medium">{achievement.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
