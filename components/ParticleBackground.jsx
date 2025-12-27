'use client'
import { useEffect, useRef } from 'react'

export default function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrameId

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Enhanced Particle system
    const particles = []
    const particleCount = 80

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.vx = (Math.random() - 0.5) * 0.8
        this.vy = (Math.random() - 0.5) * 0.8
        this.radius = Math.random() * 2.5 + 0.5
        this.opacity = Math.random() * 0.6 + 0.2
        this.pulseSpeed = Math.random() * 0.02 + 0.01
        this.pulsePhase = Math.random() * Math.PI * 2
        this.color = Math.random() > 0.5 ? 'primary' : 'accent'
      }

      update() {
        this.x += this.vx
        this.y += this.vy
        this.pulsePhase += this.pulseSpeed

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1
      }

      draw() {
        const pulse = Math.sin(this.pulsePhase) * 0.3 + 0.7
        const currentOpacity = this.opacity * pulse
        
        // Create gradient for particles
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.radius * 2
        )
        
        if (this.color === 'primary') {
          gradient.addColorStop(0, `rgba(255, 255, 255, ${currentOpacity})`)
          gradient.addColorStop(0.5, `rgba(255, 255, 255, ${currentOpacity * 0.5})`)
          gradient.addColorStop(1, `rgba(255, 255, 255, 0)`)
        } else {
          gradient.addColorStop(0, `rgba(163, 163, 163, ${currentOpacity})`)
          gradient.addColorStop(0.5, `rgba(163, 163, 163, ${currentOpacity * 0.5})`)
          gradient.addColorStop(1, `rgba(163, 163, 163, 0)`)
        }
        
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius * 2, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
        
        // Add glow effect
        ctx.shadowBlur = 10
        ctx.shadowColor = this.color === 'primary' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(163, 163, 163, 0.8)'
        ctx.fill()
        ctx.shadowBlur = 0
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach(particle => {
        particle.update()
        particle.draw()
      })

      // Enhanced connections with gradient
      particles.forEach((particle, i) => {
        particles.slice(i + 1).forEach(otherParticle => {
          const dx = particle.x - otherParticle.x
          const dy = particle.y - otherParticle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 120) {
            const opacity = 0.15 * (1 - distance / 120)
            const gradient = ctx.createLinearGradient(
              particle.x, particle.y,
              otherParticle.x, otherParticle.y
            )
            
            if (particle.color === 'primary' || otherParticle.color === 'primary') {
              gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`)
              gradient.addColorStop(1, `rgba(163, 163, 163, ${opacity})`)
            } else {
              gradient.addColorStop(0, `rgba(163, 163, 163, ${opacity})`)
              gradient.addColorStop(1, `rgba(255, 255, 255, ${opacity})`)
            }
            
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(otherParticle.x, otherParticle.y)
            ctx.strokeStyle = gradient
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  )
}