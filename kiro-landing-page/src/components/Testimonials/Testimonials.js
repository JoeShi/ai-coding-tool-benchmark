import React from 'react';
import TestimonialCard from './TestimonialCard';
import './Testimonials.css';

const Testimonials = ({ sectionTitle, testimonials }) => {
  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="container">
        <h2 className="section-title text-section-title" tabIndex="-1">{sectionTitle}</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              avatar={testimonial.avatar}
              name={testimonial.name}
              description={testimonial.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;