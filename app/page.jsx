'use client'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Download, Mail, MapPin, Calendar, ArrowRight, Sparkles, Code2, Zap, Award } from 'lucide-react'
import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import ProjectCard from '../components/ProjectCard'
import ParticleBackground from '../components/ParticleBackground'
import ContactForm from '../components/ContactForm'

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const projects = [
    {
      title: "Aladdyn Mail Server – Complete Email Infrastructure",
      description: "Built a production-ready mail server using Linux, Postfix, Dovecot, Node.js, and Express. Implemented SMTP/IMAP, domain management, and DNS records. Created MCP (Mail Control Protocol) API for email automation and chatbot commands with real-time WebSocket integration.",
      technologies: ["Linux", "Postfix", "Dovecot", "Node.js", "Express", "WebSocket", "DNS", "SMTP"],
      github: "#",
      demo: "#"
    },
    {
      title: "QuickShow – Movie Ticket Booking System",
      description: "Full-stack movie booking platform with authentication, seat selection, Stripe payments, and email notifications. Features real-time seat availability, dynamic pricing, and comprehensive admin dashboard.",
      technologies: ["React", "Tailwind CSS", "Node.js", "MongoDB", "Stripe", "Clerk", "Socket.io"],
      github: "#",
      demo: "https://yakesh-quick-show-nhnb.vercel.app"
    },
    {
      title: "F1 GPT – Formula 1 AI Chatbot",
      description: "Advanced AI chatbot specialized in Formula 1 data, built by scraping comprehensive F1 websites across all seasons. Implemented intelligent chunking algorithms to process and store historical race data, driver statistics, and season information. Features real-time query processing with contextual understanding of F1 terminology and events.",
      technologies: ["Python", "LangChain", "OpenAI", "Web Scraping", "Vector DB", "RAG", "Next.js"],
      github: "#",
      demo: "https://f1-gpt-n2ii.vercel.app"
    },
    {
      title: "Crowd Behavior Analysis in Video Surveillance",
      description: "AI-powered system using CNN and OpenCV to detect anomalies in crowds and alert law enforcement in real-time. Implements advanced computer vision algorithms for behavioral pattern recognition.",
      technologies: ["Python", "TensorFlow", "OpenCV", "CNN", "YOLO", "Real-time Processing"],
      github: "#"
    },
    {
      title: "Water Quality Monitoring System (IoT)",
      description: "IoT-based system with Arduino sensors and cloud dashboard for real-time water parameter analytics. Features predictive maintenance and automated alert systems.",
      technologies: ["Arduino", "IoT", "Cloud", "Sensors", "Dashboard", "Analytics"],
      github: "#"
    },
    {
      title: "RAG Chatbot – Universal Website Scraper",
      description: "Dynamic RAG-powered chatbot application where users can input any website URL. The system automatically scrapes, processes, and chunks the website content, then creates an intelligent chatbot capable of answering questions about that specific website's information using advanced retrieval techniques.",
      technologies: ["Python", "LangChain", "OpenAI", "Web Scraping", "Vector DB", "RAG", "Chunking"],
      github: "#"
    },
    {
      title: "Face Recognition (ESP32 Cam + TensorFlow)",
      description: "Lightweight face and emotion recognition system optimized for low-latency authentication on edge devices. Implements advanced neural networks for real-time processing.",
      technologies: ["ESP32", "TensorFlow Lite", "Computer Vision", "Edge AI", "Real-time"],
      github: "#"
    }
  ]

  const skills = {
    "Languages": ["JavaScript", "Python", "TypeScript", "SQL", "R", "HTML", "CSS", "Java", "C++", "Go"],
    "Frontend": ["React", "Next.js", "Vue.js", "Tailwind CSS", "Framer Motion", "Three.js", "GSAP"],
    "Backend": ["Node.js", "Express", "Flask", "Django", "FastAPI", "GraphQL", "REST APIs"],
    "AI/ML": ["TensorFlow", "PyTorch", "OpenCV", "LangChain", "Hugging Face", "Vector Database"],
    "Databases": ["MongoDB", "PostgreSQL", "MySQL", "Redis", "Firebase", "Supabase", "Vector DB"],
    "Cloud & DevOps": ["Vercel", "AWS", "GCP", "Docker", "Git", "Linux Server", "CI/CD"],
    "Tools": ["Git", "VS Code", "Figma", "Postman", "Tableau", "Jupyter", "WebStorm"]
  }

  return (
    <div className="min-h-screen bg-dark-900 text-white overflow-x-hidden">
      <ParticleBackground />
      <Navbar />
      
      {/* Cursor Follower */}
      <motion.div
        className="fixed w-6 h-6 bg-primary-500/30 rounded-full pointer-events-none z-50 mix-blend-difference"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-dark-900 via-dark-900 to-primary-900/20 pt-24">
        {/* Professional Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(217,70,239,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(217,70,239,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 via-transparent to-dark-900/30" />
        
        {/* Professional Accent Elements */}
        <motion.div
          style={{ y }}
          className="absolute top-32 left-32 w-64 h-64 bg-gradient-to-br from-primary-500/10 to-purple-500/10 rounded-full blur-2xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], ['0%', '-30%']) }}
          className="absolute bottom-32 right-32 w-80 h-80 bg-gradient-to-br from-purple-500/10 to-primary-500/10 rounded-full blur-2xl"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Professional Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-primary-500/10 to-purple-500/10 border border-primary-500/20 rounded-2xl mb-8 backdrop-blur-sm"
            >
              <div className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
              <span className="text-primary-300 font-medium tracking-wide">FULL STACK DEVELOPER</span>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[0.9] tracking-tight"
            >
              <div className="text-white mb-2">Hello, I'm</div>
              <div className="text-gradient-animated">Yakesh Selvakumar</div>
            </motion.h1>

            {/* Professional Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-2xl md:text-3xl font-light text-gray-300 mb-6 tracking-wide"
            >
              Building the future with <span className="text-gradient font-semibold">intelligent technology</span>
            </motion.div>
            
            {/* Professional Description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed font-light"
            >
              Transforming ideas into powerful digital solutions through innovative full-stack development, 
              advanced AI integration, and scalable system architecture. Currently contributing to cutting-edge 
              projects at <span className="text-primary-400 font-medium">ADRIG AI Technologies</span>.
            </motion.p>

            {/* Professional CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mb-16"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center space-x-3 px-10 py-4 bg-gradient-to-r from-primary-500 to-purple-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
                <span className="tracking-wide">Let's Connect</span>
              </motion.a>
            </motion.div>
            
            {/* Professional Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="flex flex-wrap justify-center gap-8 pt-8 border-t border-white/10"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">15+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">1</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">IEEE Publication</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white mb-1">2</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Certifications</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Elegant Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center space-y-2"
          >
            <div className="text-xs text-gray-400 uppercase tracking-widest font-light">Scroll</div>
            <div className="w-[1px] h-8 bg-gradient-to-b from-primary-400 to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold text-gradient mb-6">About Me</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto rounded-full" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-white mb-6">
                Passionate Developer & AI Enthusiast
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                I'm a passionate Full Stack Developer and AI enthusiast specializing in building scalable web applications, 
                intelligent systems, and real-time backend infrastructure. With hands-on experience in JavaScript, Python, 
                Node.js, and Express, I've developed production-grade systems ranging from chatbot-driven email servers to 
                AI-powered automation tools that merge creativity with robust engineering.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-primary-400" />
                  <span className="text-gray-300">Chennai, India</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary-400" />
                  <span className="text-gray-300">syakesh82@gmail.com</span>
                </div>
              </div>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-purple-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300"
              >
                <span>Let's Connect</span>
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card"
            >
              <h4 className="text-2xl font-bold text-white mb-6">Education & Background</h4>
              <div className="space-y-6">
                <div className="border-l-4 border-primary-500 pl-6">
                  <h5 className="text-xl font-semibold text-white">B.Tech CSE (AI & ML)</h5>
                  <p className="text-primary-400 font-medium">Vellore Institute of Technology (VIT), Chennai</p>
                  <p className="text-gray-400">2021 – 2025 • CGPA 7.21</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-6">
                  <h5 className="text-xl font-semibold text-white">10th & 12th (CBSE)</h5>
                  <p className="text-purple-400 font-medium">Aditya Vidyashram Residential School</p>
                  <p className="text-gray-400">2019 – 2021</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Projects Section */}
      <section id="projects" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-900/5 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold text-gradient mb-6">Featured Projects</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A showcase of my latest work in full-stack development, AI/ML, and system architecture
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto rounded-full mt-6" />
          </motion.div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold text-gradient mb-6">Skills & Technologies</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A comprehensive toolkit for building modern, scalable applications
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto rounded-full mt-6" />
          </motion.div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, skillList], categoryIndex) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="card group"
              >
                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-gradient transition-all duration-300">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skillList.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: skillIndex * 0.05 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      viewport={{ once: true }}
                      className="px-4 py-2 bg-gradient-to-r from-primary-500/20 to-purple-500/20 text-primary-300 text-sm font-medium rounded-full border border-primary-500/30 hover:border-primary-400/50 hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold text-gradient mb-6">Experience</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              My professional journey in software development and AI
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto rounded-full mt-6" />
          </motion.div>

          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card group"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-gradient transition-all duration-300">
                    Full Stack Developer
                  </h3>
                  <p className="text-primary-400 text-lg font-semibold">ADRIG AI Technologies</p>
                </div>
                <div className="flex items-center space-x-2 text-gray-400 mt-2 lg:mt-0">
                  <Calendar className="w-5 h-5" />
                  <span className="font-medium">2025 – Present</span>
                </div>
              </div>
              <ul className="text-gray-400 space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                  <span>Built scalable applications using React, Node.js, Express, and MongoDB with modern architecture patterns</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                  <span>Created secure REST APIs and real-time WebSocket integrations for live data synchronization</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0" />
                  <span>Worked on RAG chatbots, production deployments, and AI features using cutting-edge ML models</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card group"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-gradient transition-all duration-300">
                    Software Development Intern
                  </h3>
                  <p className="text-purple-400 text-lg font-semibold">Mechonyx Automation Pvt Ltd</p>
                </div>
                <div className="flex items-center space-x-2 text-gray-400 mt-2 lg:mt-0">
                  <Calendar className="w-5 h-5" />
                  <span className="font-medium">Sep 2023</span>
                </div>
              </div>
              <ul className="text-gray-400 space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                  <span>Contributed to robotics projects and cross-team collaboration in automation systems</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                  <span>Gained hands-on experience with embedded systems and IoT device integration</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Publications */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20"
          >
            <h3 className="text-3xl font-bold text-white text-center mb-12">Publications</h3>
            <div className="card group">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-xl flex-shrink-0">
                  <Award className="w-6 h-6 text-primary-400" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white group-hover:text-gradient transition-all duration-300 mb-2">
                    Multi-Attention based Convolutional Neural Network for Tamil Handwritten Character Recognition
                  </h4>
                  <p className="text-primary-400 font-medium mb-2">IEEE Access Journal • 2025</p>
                  <p className="text-gray-400 text-sm mb-3">
                    Jayachandran, S., <strong className="text-white">Selvakumar, Y.</strong> and Pearline, S.A.
                  </p>
                  <p className="text-gray-400 text-sm mb-4">
                    DOI: 10.1109/ACCESS.2025.3625588
                  </p>
                  <a 
                    href="https://ieeexplore.ieee.org/document/11217974/authors#authors"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-primary-500 to-purple-500 text-white text-sm font-medium rounded-lg hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300"
                  >
                    <span>View Publication</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mt-20"
          >
            <h3 className="text-3xl font-bold text-white text-center mb-12">Certifications</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="card text-center group">
                <h4 className="text-xl font-bold text-white group-hover:text-gradient transition-all duration-300 mb-2">
                  Tableau Course
                </h4>
                <p className="text-primary-400 font-medium">Udemy</p>
                <p className="text-gray-400 text-sm">February 2024</p>
              </div>
              <div className="card text-center group">
                <h4 className="text-xl font-bold text-white group-hover:text-gradient transition-all duration-300 mb-2">
                  AI Governance Professional
                </h4>
                <p className="text-purple-400 font-medium">IAPP AIGP</p>
                <p className="text-gray-400 text-sm">Udemy</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold text-gradient mb-6">Let's Connect</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Ready to bring your ideas to life? Let's discuss your next project
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-purple-500 mx-auto rounded-full mt-6" />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold text-white mb-8">Get in Touch</h3>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                I'm always open to discussing new opportunities, interesting projects, 
                or just having a chat about technology and innovation.
              </p>
              
              <div className="space-y-6">
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 p-4 glass rounded-xl hover:bg-white/5 transition-all duration-300"
                >
                  <div className="p-3 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-xl">
                    <Mail className="w-6 h-6 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Email</p>
                    <a href="mailto:syakesh82@gmail.com" className="text-gray-400 hover:text-primary-400 transition-colors">
                      syakesh82@gmail.com
                    </a>
                  </div>
                </motion.div>
                
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-4 p-4 glass rounded-xl hover:bg-white/5 transition-all duration-300"
                >
                  <div className="p-3 bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-xl">
                    <MapPin className="w-6 h-6 text-primary-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold">Location</p>
                    <p className="text-gray-400">Chennai, India</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-center md:text-left mb-4 md:mb-0">
              <p>© 2025 Yakesh Selvakumar. Crafted with passion and precision.</p>
              <p className="text-sm mt-1">Built with Next.js, Tailwind CSS, and Framer Motion</p>
            </div>
            <div className="flex space-x-6">
              <motion.a
                href="https://github.com/Yakesh70"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="text-gray-400 hover:text-primary-400 transition-colors"
              >
                GitHub
              </motion.a>
              <motion.a
                href="https://linkedin.com/in/yakeshs"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="text-gray-400 hover:text-primary-400 transition-colors"
              >
                LinkedIn
              </motion.a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}