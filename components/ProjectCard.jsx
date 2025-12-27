'use client'
import { motion } from 'framer-motion'
import { ExternalLink, Github, Eye, Sparkles } from 'lucide-react'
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
      <div className="relative glass-dark rounded-2xl p-8 h-full border border-white/10 hover:border-white/30 transition-all duration-500 hover-lift overflow-hidden">
        {/* Enhanced Gradient Overlay */}
        <motion.div 
          className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
          animate={{
            backgroundPosition: isHovered ? ['0% 0%', '100% 100%', '0% 0%'] : '0% 0%'
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]" />
        </div>
        
        {/* Enhanced Floating Orbs */}
        <motion.div
          animate={{
            scale: isHovered ? [1, 1.3, 1] : 1,
            opacity: isHovered ? [0.4, 0.8, 0.4] : 0.3,
            x: isHovered ? [0, 20, 0] : 0,
            y: isHovered ? [0, -20, 0] : 0,
          }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -top-10 -right-10 w-24 h-24 bg-white/10 rounded-full blur-2xl"
        />
        <motion.div
          animate={{
            scale: isHovered ? [1, 1.2, 1] : 0.8,
            opacity: isHovered ? [0.3, 0.6, 0.3] : 0.2,
            x: isHovered ? [0, -15, 0] : 0,
            y: isHovered ? [0, 15, 0] : 0,
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
          className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"
        />

        <div className="relative z-10">
          {/* Enhanced Project Header */}
          <div className="flex items-start justify-between mb-6">
            <motion.div
              animate={{ 
                scale: isHovered ? 1.1 : 1,
                rotate: isHovered ? [0, 5, -5, 0] : 0
              }}
              transition={{ duration: 0.5 }}
              className="p-4 bg-white/10 rounded-xl border border-white/20 group-hover:border-white/40 group-hover:shadow-lg group-hover:shadow-white/10 transition-all duration-300"
            >
              <Eye className="w-6 h-6 text-white group-hover:text-gray-200 transition-colors" />
            </motion.div>
            
            <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-[-5px] group-hover:translate-y-0">
              {project.github && (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, rotate: 5, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 border border-white/10 hover:border-white/30"
                >
                  <Github className="w-4 h-4 text-gray-300 hover:text-white transition-colors" />
                </motion.a>
              )}
              {project.demo && (
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, rotate: -5, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2.5 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 border border-white/10 hover:border-white/30"
                >
                  <ExternalLink className="w-4 h-4 text-gray-300 hover:text-white transition-colors" />
                </motion.a>
              )}
            </div>
          </div>

          {/* Enhanced Project Title */}
          <motion.h3
            animate={{ y: isHovered ? -3 : 0 }}
            className="text-xl font-bold text-white mb-4 group-hover:text-gradient transition-all duration-300 leading-tight"
          >
            <span className="relative">
              {project.title}
              <motion.span
                className="absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-500"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
              />
            </span>
          </motion.h3>

          {/* Enhanced Project Description */}
          <motion.p
            animate={{ y: isHovered ? -3 : 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-4 group-hover:text-gray-300 transition-colors duration-300"
          >
            {project.description}
          </motion.p>

          {/* Enhanced Technology Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map((tech, techIndex) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: techIndex * 0.05 }}
                whileHover={{ 
                  scale: 1.1, 
                  y: -2,
                  boxShadow: "0 4px 12px rgba(255, 255, 255, 0.1)"
                }}
                className="px-3 py-1.5 bg-white/10 text-white text-xs font-semibold rounded-full border border-white/20 hover:border-white/40 hover:bg-white/15 transition-all duration-300 cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          {/* Enhanced Action Buttons */}
          <div className="flex space-x-3">
            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group/btn flex items-center space-x-2 px-5 py-2.5 bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white rounded-lg transition-all duration-300 text-sm font-semibold border border-white/10 hover:border-white/30 relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-500"
                />
                <Github className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Code</span>
              </motion.a>
            )}
            {project.demo && (
              <motion.a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-5 py-2.5 bg-white text-black rounded-lg transition-all duration-300 text-sm font-semibold hover:shadow-lg hover:shadow-white/20 relative overflow-hidden group/btn"
              >
                <motion.div
                  className="absolute inset-0 bg-gray-200 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
                />
                <ExternalLink className="w-4 h-4 relative z-10" />
                <span className="relative z-10">Demo</span>
                <motion.div
                  className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700"
                />
              </motion.a>
            )}
          </div>
        </div>

        {/* Enhanced Animated Border */}
        <motion.div 
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          animate={isHovered ? {
            background: [
              'linear-gradient(0deg, rgba(255,255,255,0.2), rgba(163,163,163,0.2))',
              'linear-gradient(90deg, rgba(255,255,255,0.2), rgba(163,163,163,0.2))',
              'linear-gradient(180deg, rgba(255,255,255,0.2), rgba(163,163,163,0.2))',
              'linear-gradient(270deg, rgba(255,255,255,0.2), rgba(163,163,163,0.2))',
              'linear-gradient(360deg, rgba(255,255,255,0.2), rgba(163,163,163,0.2))'
            ]
          } : {}}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="absolute inset-0 rounded-2xl bg-white p-[1.5px]">
            <div className="w-full h-full rounded-2xl bg-dark-900" />
          </div>
        </motion.div>
        
        {/* Shine Effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none"
          initial={{ x: '-100%', skewX: '-20deg' }}
          whileHover={{ x: '200%' }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </motion.div>
      </div>
    </motion.div>
  )
}