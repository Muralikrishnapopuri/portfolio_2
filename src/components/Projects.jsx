import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform with real-time inventory, payment processing, and admin dashboard.',
      longDescription: 'Built with React, Node.js, and MongoDB. Features include user authentication, shopping cart, order management, and Stripe payment integration.',
      image: '🛒',
      tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'fullstack',
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates and team collaboration features.',
      longDescription: 'React frontend with Redux state management, Node.js backend with WebSocket for real-time updates, and PostgreSQL database.',
      image: '📋',
      tags: ['React', 'Redux', 'Node.js', 'PostgreSQL'],
      category: 'fullstack',
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Beautiful weather dashboard with location-based forecasts, weather maps, and historical data.',
      longDescription: 'React application integrating multiple weather APIs, featuring interactive maps, data visualization with D3.js, and offline caching.',
      image: '🌤️',
      tags: ['React', 'API', 'D3.js', 'PWA'],
      category: 'frontend',
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 4,
      title: 'AI Chat Assistant',
      description: 'Intelligent chatbot powered by machine learning with natural language processing capabilities.',
      longDescription: 'Python backend with TensorFlow for NLP, Node.js API gateway, and React frontend. Features include context-aware responses and learning capabilities.',
      image: '🤖',
      tags: ['Python', 'TensorFlow', 'React', 'NLP'],
      category: 'backend',
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 5,
      title: 'Portfolio Website',
      description: 'Modern portfolio website with stunning animations and interactive elements.',
      longDescription: 'Built with React and Framer Motion. Features particle effects, smooth scrolling, and responsive design.',
      image: '💼',
      tags: ['React', 'Framer Motion', 'CSS', 'Responsive'],
      category: 'frontend',
      github: 'https://github.com',
      live: 'https://example.com',
    },
    {
      id: 6,
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with real-time data visualization.',
      longDescription: 'React dashboard with D3.js charts, Node.js backend, and integrations with major social media APIs.',
      image: '📊',
      tags: ['React', 'D3.js', 'Node.js', 'APIs'],
      category: 'fullstack',
      github: 'https://github.com',
      live: 'https://example.com',
    },
  ];

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'fullstack', label: 'Full Stack' },
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="projects" className="projects section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">My Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <div className="title-underline"></div>
        </motion.div>

        <motion.div
          className="project-filters"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>

        <motion.div
          className="projects-grid"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                whileHover={{ y: -10 }}
              >
                <div className="card-glow"></div>

                <div className="card-particles">
                  {[...Array(15)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="particle"
                      initial={{
                        x: Math.random() * 100,
                        y: Math.random() * 100,
                      }}
                      animate={{
                        x: hoveredProject === project.id ? Math.random() * 100 : Math.random() * 100,
                        y: hoveredProject === project.id ? Math.random() * 100 : Math.random() * 100,
                        opacity: hoveredProject === project.id ? 1 : 0.5,
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        repeatType: 'reverse',
                      }}
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                    />
                  ))}
                </div>

                <div className="project-image">
                  <span className="project-emoji">{project.image}</span>
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaGithub />
                    </motion.a>
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaExternalLinkAlt />
                    </motion.a>
                    <motion.button
                      className="project-link"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaCode />
                    </motion.button>
                  </div>
                </div>

                <div className="card-shine-effect"></div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          className="projects-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View All Projects on GitHub
            <span className="btn-shine"></span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;