'use client'
import { Sun, Moon } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from './ThemeProvider'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.1, rotate: 15 }}
      whileTap={{ scale: 0.9 }}
      className="relative p-2.5 rounded-xl bg-white/10 border border-white/20 hover:border-white/40 hover:bg-white/15 transition-all duration-300 group"
      aria-label="Toggle theme"
    >
      <motion.div
        animate={{ rotate: theme === 'dark' ? 0 : 180 }}
        transition={{ duration: 0.3 }}
        className="relative z-10"
      >
        {theme === 'dark' ? (
          <Sun className="w-4 h-4 text-white group-hover:text-gray-200 transition-colors" />
        ) : (
          <Moon className="w-4 h-4 text-primary-300 group-hover:text-primary-200 transition-colors" />
        )}
      </motion.div>
      <motion.div
        className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
    </motion.button>
  )
}