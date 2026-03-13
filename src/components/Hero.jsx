import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

const Hero = ({ mousePosition }) => {
  const [displayText, setDisplayText] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const fullText = "Krish";
  const roles = ['Full Stack Developer', 'UI/UX Designer', 'Problem Solver', 'Tech Enthusiast'];

  useEffect(() => {
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(typeInterval);
      }
    }, 150);

    return () => clearInterval(typeInterval);
  }, []);

  useEffect(() => {
    const roleInterval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % roles.length);
    }, 3000);

    return () => clearInterval(roleInterval);
  }, [roles.length]);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="name-typed">{displayText}</span>
            <span className="cursor">|</span>
          </motion.h1>

          <motion.div
            className="hero-role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span className="role-prefix">I'm a </span>
            <span className="role-text">
              {roles.map((role, index) => (
                <motion.span
                  key={role}
                  className={`role-word ${index === currentWordIndex ? 'active' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: index === currentWordIndex ? 1 : 0,
                    y: index === currentWordIndex ? 0 : 20
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {role}
                </motion.span>
              ))}
            </span>
          </motion.div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            Crafting digital experiences with clean code and creative design.
            Passionate about building scalable web applications that make a difference.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
          >
            <motion.button
              className="btn btn-primary"
              onClick={scrollToContact}
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(212, 175, 55, 0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="btn-text">Get In Touch</span>
              <span className="btn-shine"></span>
            </motion.button>

            <motion.button
              className="btn btn-secondary"
              onClick={scrollToProjects}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <InteractiveOrb mousePosition={mousePosition} />
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 2.5 },
          y: { delay: 2.5, duration: 1.5, repeat: Infinity }
        }}
      >
        <span className="scroll-text">Scroll Down</span>
        <div className="scroll-arrow">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M19 12l-7 7-7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </motion.div>
    </section>
  );
};

const InteractiveOrb = ({ mousePosition }) => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const animationRef = useRef(null);
  const orbRef = useRef(null);
  const [orbPosition, setOrbPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();

    canvas.width = 400;
    canvas.height = 400;

    // Initialize particles around the orb
    const particleCount = 50;
    particlesRef.current = [];

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 120 + Math.random() * 30;
      particlesRef.current.push({
        x: canvas.width / 2 + Math.cos(angle) * radius,
        y: canvas.height / 2 + Math.sin(angle) * radius,
        baseX: canvas.width / 2 + Math.cos(angle) * radius,
        baseY: canvas.height / 2 + Math.sin(angle) * radius,
        angle: angle,
        radius: radius,
        size: Math.random() * 4 + 2,
        color: Math.random() > 0.5 ? '#D4AF37' : '#A855F7',
        speed: Math.random() * 0.02 + 0.01,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Calculate mouse position relative to canvas
      const canvasRect = canvas.getBoundingClientRect();
      const mouseX = mousePosition.x - canvasRect.left;
      const mouseY = mousePosition.y - canvasRect.top;

      // Draw outer glow rings
      for (let i = 3; i >= 0; i--) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, 150 + i * 20, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(168, 85, 247, ${0.1 - i * 0.02})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Draw main orb gradient
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 100);
      gradient.addColorStop(0, 'rgba(212, 175, 55, 0.8)');
      gradient.addColorStop(0.5, 'rgba(147, 51, 234, 0.6)');
      gradient.addColorStop(1, 'rgba(45, 27, 78, 0.3)');

      ctx.beginPath();
      ctx.arc(centerX, centerY, 100, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Inner glow
      const innerGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 60);
      innerGradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
      innerGradient.addColorStop(0.5, 'rgba(212, 175, 55, 0.5)');
      innerGradient.addColorStop(1, 'rgba(147, 51, 234, 0)');

      ctx.beginPath();
      ctx.arc(centerX, centerY, 60, 0, Math.PI * 2);
      ctx.fillStyle = innerGradient;
      ctx.fill();

      // Update and draw particles with mouse interaction
      particlesRef.current.forEach((particle) => {
        // Update particle position based on angle
        particle.angle += particle.speed;
        const orbitRadius = particle.radius + Math.sin(particle.angle * 5) * 5;

        let targetX = centerX + Math.cos(particle.angle) * orbitRadius;
        let targetY = centerY + Math.sin(particle.angle) * orbitRadius;

        // Mouse interaction - particles move away from mouse
        const dx = mouseX - particle.x;
        const dy = mouseY - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 100;

        if (distance < maxDistance && Number.isFinite(distance) && distance > 0) {
          const force = (maxDistance - distance) / maxDistance;
          const angle = Math.atan2(dy, dx);
          targetX -= Math.cos(angle) * force * 50;
          targetY -= Math.sin(angle) * force * 50;
        }

        // Smooth movement
        particle.x += (targetX - particle.x) * 0.1;
        particle.y += (targetY - particle.y) * 0.1;

        // Draw particle with glow
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.shadowBlur = 20;
        ctx.shadowColor = particle.color;
        ctx.fill();

        // Draw trail
        ctx.beginPath();
        ctx.moveTo(particle.x, particle.y);
        ctx.lineTo(particle.baseX, particle.baseY);
        ctx.strokeStyle = `rgba(212, 175, 55, 0.1)`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      // Draw center icon (code brackets)
      ctx.font = 'bold 40px "Fira Code", monospace';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('< />', centerX, centerY);

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationRef.current);
    };
  }, [mousePosition]);

  return (
    <div className="interactive-orb-container" ref={orbRef}>
      <canvas ref={canvasRef} />
      <div className="orb-particles">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-particle"
            initial={{
              x: Math.cos(i * 18 * Math.PI / 180) * 150,
              y: Math.sin(i * 18 * Math.PI / 180) * 150,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2 + Math.random(),
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Hero;