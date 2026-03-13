import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import './Testimonials.css';

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc.',
      avatar: '👩‍💼',
      content: 'Krish is an exceptional developer who delivered our project ahead of schedule. His attention to detail and problem-solving skills are outstanding. I highly recommend him for any development work.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Product Manager, InnovateCo',
      avatar: '👨‍💻',
      content: 'Working with Krish was a fantastic experience. He understood our requirements perfectly and implemented them with precision. The quality of his code is top-notch.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Founder, DesignHub',
      avatar: '👩‍🎨',
      content: 'Krish transformed our vision into reality. His technical expertise combined with his creative approach resulted in a product that exceeded our expectations. Truly a pleasure to work with!',
      rating: 5,
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'CTO, CloudNine Solutions',
      avatar: '👨‍💼',
      content: 'I have worked with many developers, and Krish stands out for his professionalism and skill. He built a scalable architecture for our platform that has handled tremendous growth.',
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="testimonials section" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">What Clients Say</span>
          <h2 className="section-title">Testimonials</h2>
          <div className="title-underline"></div>
        </motion.div>

        <div className="testimonials-wrapper">
          <div className="testimonials-slider">
            <motion.div
              className="testimonials-track"
              animate={{ x: `-${activeIndex * 100}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  className={`testimonial-card ${index === activeIndex ? 'active' : ''}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="quote-icon">
                    <FaQuoteLeft />
                  </div>

                  <p className="testimonial-content">{testimonial.content}</p>

                  <div className="testimonial-rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="star" />
                    ))}
                  </div>

                  <div className="testimonial-author">
                    <div className="author-avatar">
                      <span>{testimonial.avatar}</span>
                    </div>
                    <div className="author-info">
                      <h4 className="author-name">{testimonial.name}</h4>
                      <p className="author-role">{testimonial.role}</p>
                    </div>
                  </div>

                  <div className="card-particles-bg">
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="bg-particle"
                        animate={{
                          x: Math.random() * 200 - 100,
                          y: Math.random() * 200 - 100,
                          opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                          duration: 3 + Math.random() * 2,
                          repeat: Infinity,
                          repeatType: 'reverse',
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="slider-controls">
            <button
              className="slider-btn prev"
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
            >
              <FiChevronLeft />
            </button>

            <div className="slider-dots">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`slider-dot ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              className="slider-btn next"
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>

        <motion.div
          className="brands-section"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <p className="brands-title">Trusted by companies worldwide</p>
          <div className="brands-grid">
            {['🚀 TechCorp', '💡 InnovateLabs', '🌐 WebScale', '⚡ FastDeploy', '☁️ CloudBase'].map((brand, index) => (
              <motion.div
                key={index}
                className="brand-item"
                whileHover={{ scale: 1.05 }}
                transition={{ delay: index * 0.1 }}
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="testimonials-bg">
        <div className="bg-gradient"></div>
      </div>
    </section>
  );
};

export default Testimonials;