import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Slideshow.css';

const Slideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const slideRef = useRef(null);

  const slides = [
    {
      id: 1,
      title: 'Full Stack Development',
      subtitle: 'End-to-End Solutions',
      description: 'Building scalable web applications from frontend to backend with modern technologies.',
      image: '🌐',
      gradient: 'linear-gradient(135deg, #6B21A8, #D4AF37)',
    },
    {
      id: 2,
      title: 'UI/UX Design',
      subtitle: 'User-Centered Design',
      description: 'Creating intuitive and beautiful interfaces that users love to interact with.',
      image: '🎨',
      gradient: 'linear-gradient(135deg, #D4AF37, #9333EA)',
    },
    {
      id: 3,
      title: 'Cloud Architecture',
      subtitle: 'Scalable Infrastructure',
      description: 'Designing and deploying cloud-native applications with AWS and Docker.',
      image: '☁️',
      gradient: 'linear-gradient(135deg, #9333EA, #D4AF37)',
    },
    {
      id: 4,
      title: 'API Development',
      subtitle: 'RESTful & GraphQL',
      description: 'Building robust APIs that power seamless data communication.',
      image: '⚡',
      gradient: 'linear-gradient(135deg, #D4AF37, #6B21A8)',
    },
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="slideshow section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="section-subtitle">What I Offer</span>
          <h2 className="section-title">My Services</h2>
          <div className="title-underline"></div>
        </motion.div>

        <div
          className="slideshow-container"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="slides-wrapper" ref={slideRef}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                className="slide"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                style={{ background: slides[currentSlide].gradient }}
              >
                <div className="slide-content">
                  <motion.div
                    className="slide-icon"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {slides[currentSlide].image}
                  </motion.div>

                  <motion.span
                    className="slide-subtitle"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {slides[currentSlide].subtitle}
                  </motion.span>

                  <motion.h3
                    className="slide-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {slides[currentSlide].title}
                  </motion.h3>

                  <motion.p
                    className="slide-description"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    {slides[currentSlide].description}
                  </motion.p>

                  <motion.button
                    className="slide-btn"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Learn More
                  </motion.button>
                </div>

                <div className="slide-decoration">
                  <div className="decoration-circle dc-1"></div>
                  <div className="decoration-circle dc-2"></div>
                  <div className="decoration-circle dc-3"></div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="slideshow-controls">
            <button
              className="control-btn prev"
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <div className="slide-indicators">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${currentSlide === index ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                >
                  <span className="indicator-fill"></span>
                </button>
              ))}
            </div>

            <button
              className="control-btn next"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="slide-previews">
          {slides.map((slide, index) => (
            <motion.div
              key={slide.id}
              className={`preview-card ${currentSlide === index ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="preview-icon">{slide.image}</span>
              <span className="preview-title">{slide.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Slideshow;