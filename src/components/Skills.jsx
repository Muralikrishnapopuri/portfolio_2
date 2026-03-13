import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaReact, FaNodeJs, FaPython, FaDatabase, FaDocker, FaAws, FaGitAlt, FaFigma } from 'react-icons/fa';
import { SiJavascript, SiTypescript, SiMongodb, SiPostgresql, SiRedux, SiNextdotjs, SiTailwindcss, SiGraphql } from 'react-icons/si';
import './Skills.css';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    {
      title: 'Frontend',
      icon: '🎨',
      skills: [
        { name: 'React', icon: <FaReact />, level: 95 },
        { name: 'JavaScript', icon: <SiJavascript />, level: 95 },
        { name: 'TypeScript', icon: <SiTypescript />, level: 90 },
        { name: 'Next.js', icon: <SiNextdotjs />, level: 88 },
        { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 92 },
        { name: 'Redux', icon: <SiRedux />, level: 85 },
      ],
    },
    {
      title: 'Backend',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', icon: <FaNodeJs />, level: 92 },
        { name: 'Python', icon: <FaPython />, level: 88 },
        { name: 'GraphQL', icon: <SiGraphql />, level: 85 },
        { name: 'Express.js', icon: <FaNodeJs />, level: 90 },
        { name: 'REST APIs', icon: <FaDatabase />, level: 95 },
      ],
    },
    {
      title: 'Database',
      icon: '🗄️',
      skills: [
        { name: 'MongoDB', icon: <SiMongodb />, level: 90 },
        { name: 'PostgreSQL', icon: <SiPostgresql />, level: 88 },
        { name: 'Redis', icon: <FaDatabase />, level: 82 },
        { name: 'Firebase', icon: <FaDatabase />, level: 85 },
      ],
    },
    {
      title: 'DevOps & Tools',
      icon: '🛠️',
      skills: [
        { name: 'Docker', icon: <FaDocker />, level: 85 },
        { name: 'AWS', icon: <FaAws />, level: 82 },
        { name: 'Git', icon: <FaGitAlt />, level: 95 },
        { name: 'Figma', icon: <FaFigma />, level: 88 },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section id="skills" className="skills section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">What I Know</span>
          <h2 className="section-title">My Skills</h2>
          <div className="title-underline"></div>
        </motion.div>

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="skill-category"
              variants={cardVariants}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(212, 175, 55, 0.2)' }}
            >
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3 className="category-title">{category.title}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    className="skill-item"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.1 * skillIndex + categoryIndex * 0.1 }}
                  >
                    <div className="skill-info">
                      <div className="skill-icon-wrapper">
                        {skill.icon}
                      </div>
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + skillIndex * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="card-shine"></div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="skills-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
        >
          <p className="cta-text">Want to see these skills in action?</p>
          <motion.button
            className="btn btn-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const element = document.getElementById('projects');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            View My Projects
          </motion.button>
        </motion.div>
      </div>

      <div className="skills-decoration">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>
    </section>
  );
};

export default Skills;