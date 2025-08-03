import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Testimonials from './Testimonials';

// Mock data for testing
const mockTestimonialsData = {
  sectionTitle: "Customer Reviews",
  testimonials: [
    {
      quote: "This product changed my life completely.",
      avatar: "/images/avatar-1.png",
      name: "John Doe",
      description: "CEO, Tech Company"
    },
    {
      quote: "Amazing service and great support team.",
      avatar: "/images/avatar-2.png",
      name: "Jane Smith",
      description: "Marketing Director"
    },
    {
      quote: "Highly recommend to anyone looking for quality.",
      avatar: "/images/avatar-3.png",
      name: "Bob Johnson",
      description: "Product Manager"
    }
  ]
};

describe('Testimonials Component', () => {
  test('renders section title correctly', () => {
    render(<Testimonials {...mockTestimonialsData} />);
    
    expect(screen.getByText('Customer Reviews')).toBeInTheDocument();
    expect(screen.getByText('Customer Reviews')).toHaveClass('section-title');
  });

  test('renders all testimonial cards', () => {
    render(<Testimonials {...mockTestimonialsData} />);
    
    // Check that all quotes are rendered
    expect(screen.getByText('"This product changed my life completely."')).toBeInTheDocument();
    expect(screen.getByText('"Amazing service and great support team."')).toBeInTheDocument();
    expect(screen.getByText('"Highly recommend to anyone looking for quality."')).toBeInTheDocument();
    
    // Check that all names are rendered
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('Jane Smith')).toBeInTheDocument();
    expect(screen.getByText('Bob Johnson')).toBeInTheDocument();
    
    // Check that all descriptions are rendered
    expect(screen.getByText('CEO, Tech Company')).toBeInTheDocument();
    expect(screen.getByText('Marketing Director')).toBeInTheDocument();
    expect(screen.getByText('Product Manager')).toBeInTheDocument();
  });

  test('renders correct number of testimonial cards', () => {
    render(<Testimonials {...mockTestimonialsData} />);
    
    const testimonialCards = screen.getAllByAltText(/profile photo/);
    expect(testimonialCards).toHaveLength(3);
  });

  test('applies correct CSS classes', () => {
    render(<Testimonials {...mockTestimonialsData} />);
    
    // Check section classes
    const section = document.querySelector('.testimonials-section');
    expect(section).toHaveClass('section', 'testimonials-section');
    
    // Check grid container
    const grid = document.querySelector('.testimonials-grid');
    expect(grid).toBeInTheDocument();
    
    // Check individual cards
    const cards = document.querySelectorAll('.testimonial-card');
    expect(cards).toHaveLength(3);
  });

  test('handles empty testimonials array', () => {
    const emptyData = {
      sectionTitle: "No Reviews",
      testimonials: []
    };
    
    render(<Testimonials {...emptyData} />);
    
    expect(screen.getByText('No Reviews')).toBeInTheDocument();
    const cards = document.querySelectorAll('.testimonial-card');
    expect(cards).toHaveLength(0);
  });

  test('handles missing section title', () => {
    const dataWithoutTitle = {
      testimonials: mockTestimonialsData.testimonials
    };
    
    render(<Testimonials {...dataWithoutTitle} />);
    
    // Should still render testimonials even without title
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  test('avatar images have correct alt text', () => {
    render(<Testimonials {...mockTestimonialsData} />);
    
    expect(screen.getByAltText('John Doe profile photo')).toBeInTheDocument();
    expect(screen.getByAltText('Jane Smith profile photo')).toBeInTheDocument();
    expect(screen.getByAltText('Bob Johnson profile photo')).toBeInTheDocument();
  });

  test('quotes are properly formatted with quotation marks', () => {
    render(<Testimonials {...mockTestimonialsData} />);
    
    // Check that quotes include quotation marks
    const quotes = document.querySelectorAll('.testimonial-quote');
    expect(quotes[0]).toHaveTextContent('"This product changed my life completely."');
    expect(quotes[1]).toHaveTextContent('"Amazing service and great support team."');
    expect(quotes[2]).toHaveTextContent('"Highly recommend to anyone looking for quality."');
  });
});