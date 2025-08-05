"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface Project {
  title: string
  description: string
  image: string
  tech: string[]
  liveUrl?: string
  githubUrl?: string
  featured?: boolean
}

interface ProjectCardProps {
  project: Project
  featured?: boolean
}

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className={`group relative bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-200 dark:border-slate-700 ${
        featured ? "lg:col-span-1 shadow-xl" : ""
      }`}
    >
      {/* Featured badge */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="absolute top-4 right-4 z-20 bg-gradient-to-r from-cyan-400 to-cyan-500 text-navy-900 px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1"
        >
          <Star className="w-3 h-3 fill-current" />
          <span>Featured</span>
        </motion.div>
      )}

      {/* Project Image */}
      <div className="relative overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          className={`relative ${featured ? "h-64 sm:h-72" : "h-48 sm:h-56"}`}
        >
          <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

          {/* Animated overlay pattern */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-navy-900/20"
          />
        </motion.div>

        {/* Hover Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 bg-navy-900/90 backdrop-blur-sm flex items-center justify-center space-x-4"
        >
          {project.liveUrl && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileHover={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Button
                size="sm"
                className="bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-navy-900 shadow-lg"
                onClick={() => window.open(project.liveUrl, "_blank")}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Live Demo
              </Button>
            </motion.div>
          )}
          {project.githubUrl && (
            <motion.div
              initial={{ scale: 0, rotate: 180 }}
              whileHover={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <Button
                size="sm"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-navy-900 bg-transparent backdrop-blur-sm"
                onClick={() => window.open(project.githubUrl, "_blank")}
              >
                <Github className="w-4 h-4 mr-2" />
                Code
              </Button>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Project Content */}
      <div className={`p-6 ${featured ? "p-8" : ""}`}>
        <motion.h3
          whileHover={{ x: 5 }}
          className={`font-bold text-navy-900 dark:text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300 ${
            featured ? "text-2xl" : "text-xl"
          }`}
        >
          {project.title}
        </motion.h3>

        <p className={`text-slate-600 dark:text-slate-300 mb-6 leading-relaxed ${featured ? "text-base" : "text-sm"}`}>
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech, index) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="px-3 py-1 bg-gradient-to-r from-cyan-400/10 to-navy-900/10 text-cyan-400 rounded-full text-xs font-medium border border-cyan-400/20 backdrop-blur-sm"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>

      {/* Enhanced 3D Tilt Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-3xl"
        whileHover={{
          rotateX: 5,
          rotateY: 5,
          z: 50,
        }}
        transition={{ duration: 0.3 }}
        style={{
          transformStyle: "preserve-3d",
          transformOrigin: "center center",
        }}
      />

      {/* Subtle glow effect */}
      <motion.div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: "linear-gradient(135deg, rgba(0, 240, 255, 0.1) 0%, rgba(10, 25, 47, 0.1) 100%)",
          filter: "blur(20px)",
          transform: "scale(1.1)",
        }}
      />
    </motion.div>
  )
}
