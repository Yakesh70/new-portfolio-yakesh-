'use client'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Eye } from 'lucide-react'
import { useState } from 'react'

export default function ProjectCard({ project, index }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        bounce: 0.3
      }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative overflow-hidden"
    >
      {/* Main Card */}
      <div className="relative glass-dark rounded-2xl p-8 h-full border border-white/10 hover:border-primary-500/50 transition-all duration-500 hover-lift">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
        
        {/* Floating Orb */}
        <motion.div
          animate={{
            scale: isHovered ? 1.2 : 1,
            opacity: isHovered ? 0.8 : 0.4,
          }}
          className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-primary-400 to-purple-500 rounded-full blur-xl"
        />

        <div className="relative z-10">
          {/* Project Header */}
          <div className="flex items-start justify-between mb-4">
            <motion.div
              animate={{ scale: isHovered ? 1.05 : 1 }}
              className="p-3 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-xl border border-primary-500/30"
            >
              <Eye className="w-6 h-6 text-primary-400" />
            </motion.div>
            
            <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
              {project.github && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <Github className="w-4 h-4 text-gray-300" />
                </motion.a>
              )}
              {project.demo && (
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-gray-300" />
                </motion.a>
              )}
            </div>
          </div>

          {/* Project Title */}
          <motion.h3
            animate={{ y: isHovered ? -2 : 0 }}
            className="text-xl font-bold text-white mb-3 group-hover:text-gradient transition-all duration-300"
          >
            {project.title}
          </motion.h3>

          {/* Project Description */}
          <motion.p
            animate={{ y: isHovered ? -2 : 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3"
          >
            {project.description}
          </motion.p>

          {/* Technology Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech, techIndex) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: techIndex * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="px-3 py-1 bg-gradient-to-r from-primary-500/20 to-purple-500/20 text-primary-300 text-xs font-medium rounded-full border border-primary-500/30 hover:border-primary-400/50 transition-all duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white rounded-lg transition-all duration-300 text-sm font-medium border border-white/10 hover:border-white/20"
              >
                <Github className="w-4 h-4" />
                <span>Code</span>
              </motion.a>
            )}
            {project.demo && (
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg transition-all duration-300 text-sm font-medium hover:shadow-lg hover:shadow-primary-500/25"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Demo</span>
              </motion.a>
            )}
          </div>
        </div>

        {/* Animated Border */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500 via-purple-500 to-primary-500 p-[1px]">
            <div className="w-full h-full rounded-2xl bg-dark-900" />
          </div>
        </div>
      </div>
    </motion.div>
  )
}