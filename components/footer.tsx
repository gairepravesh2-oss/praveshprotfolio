"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Facebook, Instagram, Heart } from "lucide-react"

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    url: "#",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    url: "#",
  },
  {
    name: "Facebook",
    icon: Facebook,
    url: "https://www.facebook.com/share/1JmKZJRReA/",
  },
  {
    name: "Instagram",
    icon: Instagram,
    url: "https://www.instagram.com/pravesh_gaire?igsh=bTI4MGZpem5ha3Bo",
  },
]

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8"
        >
          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                className="p-3 bg-white dark:bg-slate-700 rounded-full shadow-lg hover:shadow-xl transition-shadow duration-300 group"
              >
                <social.icon className="w-6 h-6 text-slate-600 dark:text-slate-300 group-hover:text-cyan-400 transition-colors duration-300" />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-center space-x-2 text-slate-600 dark:text-slate-300"
          >
            <span>© 2024 Pravesh Gaire. Made with</span>
            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}>
              <Heart className="w-4 h-4 text-red-500 fill-current" />
            </motion.div>
            <span>and lots of coffee</span>
          </motion.div>

          {/* Quote */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-slate-500 dark:text-slate-400 italic max-w-md mx-auto"
          >
            "The best way to predict the future is to create it."
          </motion.p>
        </motion.div>
      </div>
    </footer>
  )
}
