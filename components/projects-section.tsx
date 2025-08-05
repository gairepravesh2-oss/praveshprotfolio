"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import ProjectCard from "@/components/project-card"
import { Sparkles, TrendingUp } from "lucide-react"

const projects = [
  {
    title: "Primesoft Tech",
    description: "Delivering innovative and scalable cloud and software solutions for businesses worldwide.",
    image: "/tech-company-cloud.png",
    tech: ["React", "Next.js", "AWS", "Node.js", "MongoDB"],
    liveUrl: "https://primesoft-web.vercel.app",
    featured: true,
  },
  {
    title: "Betta POS",
    description: "Next-gen POS system tailored for retail & hospitality, offering seamless integration and analytics.",
    image: "/modern-pos-analytics.png",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe", "Docker"],
    liveUrl: "https://bettapos.com",
    featured: true,
  },
  {
    title: "AI Face Attendance System",
    description: "Facial recognition system for automated attendance tracking with real-time analytics.",
    image: "/facial-recognition-attendance-interface.png",
    tech: ["Python", "OpenCV", "TensorFlow", "Flask", "SQLite"],
    githubUrl: "#",
    featured: false,
  },
  {
    title: "School Management System",
    description: "Comprehensive school management platform with AI-powered analytics and insights.",
    image: "/school-dashboard-analytics.png",
    tech: ["React", "Django", "PostgreSQL", "Chart.js", "Redis"],
    githubUrl: "#",
    featured: false,
  },
  {
    title: "AI Customer Service Chatbot",
    description: "Intelligent chatbot using NLP for automated customer service and support.",
    image: "/ai-chatbot-interface.png",
    tech: ["Python", "NLTK", "FastAPI", "React", "WebSocket"],
    githubUrl: "#",
    featured: false,
  },
]

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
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
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-400 font-medium">Featured Work</span>
        </motion.div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-navy-900 to-slate-700 dark:from-white dark:to-cyan-400 bg-clip-text text-transparent mb-4">
          Featured Projects
        </h2>
        <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
          A showcase of my recent work in AI, web development, and innovative solutions that make a real impact
        </p>
      </motion.div>

      <div className="grid gap-8">
        {/* Featured Projects */}
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center space-x-2 mb-8"
          >
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <h3 className="text-xl font-semibold text-navy-900 dark:text-white">Featured Projects</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-400/50 to-transparent"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects
              .filter((project) => project.featured)
              .map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
                >
                  <ProjectCard project={project} featured />
                </motion.div>
              ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex items-center space-x-2 mb-8"
          >
            <Sparkles className="w-5 h-5 text-slate-500" />
            <h3 className="text-xl font-semibold text-navy-900 dark:text-white">Other Projects</h3>
            <div className="flex-1 h-px bg-gradient-to-r from-slate-300/50 to-transparent"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects
              .filter((project) => !project.featured)
              .map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                  transition={{ duration: 0.8, delay: 1.2 + index * 0.1 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </section>
  )
}
