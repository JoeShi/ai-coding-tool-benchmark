import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import TestimonialCard from './TestimonialCard';

// Mock testimonial data
const mockTestimonial = {
  quote: "This is an amazing product that exceeded my expectations.",
  avatar: "/images/test-avatar.png",
  name: "John Doe",
  description: "CEO, Tech Company"
};

describe('TestimonialCard Component', () => {
  test('renders testimonial content correctly', () => {
    render(<TestimonialCard {...mockTestimonial} />);
    
    expect(screen.getByText('"This is an amazing product that exceeded my expectations."')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('CEO, Tech Company')).toBeInTheDocument();
  });

  test('renders avatar image with correct attributes', () => {
    render(<TestimonialCard {...mockTestimonial} />);
    
    const avatar = screen.getByAltText('John Doe profile photo');
    expect(avatar).toBeInTheDocument();
    expect(avatar).toHaveAttribute('src', '/images/test-avatar.png');
    expect(avatar).toHaveAttribute('alt', 'John Doe profile photo');
  });

  test('shows loading spinner initially', () => {
    render(<TestimonialCard {...mockTestimonial} />);
    
    const spinner = document.querySelector('.spinner');
    expect(spinner).toBeInTheDocument();
  });

  test('hides loading spinner when image loads', async () => {
    render(<TestimonialCard {...mockTestimonial} />);
    
    const avatar = screen.getByAltText('John Doe profile photo');
    
    // Simulate image load
    fireEvent.load(avatar);
    
    await waitFor(() => {
      expect(avatar).toHaveStyle('display: block');
    });
  });

  test('shows fallback when image fails to load', async () => {
    render(<TestimonialCard {...mockTestimonial} />);
    
    const avatar = screen.getByAltText('John Doe profile photo');
    
    // Simulate image error
    fireEvent.error(avatar);
    
    await waitFor(() => {
      const initials = screen.getByText('J');
      expect(initials).toBeInTheDocument();
      expect(initials).toHaveClass('avatar-initials');
    });
  });

  test('handles missing avatar gracefully', () => {
    const testimonialWithoutAvatar = {
      ...mockTestimonial,
      avatar: ''
    };
    
    render(<TestimonialCard {...testimonialWithoutAvatar} />);
    
    // Should show loading state initially
    const spinner = document.querySelector('.spinner');
    expect(spinner).toBeInTheDocument();
  });

  test('handles missing name gracefully', () => {
    const testimonialWithoutName = {
      ...mockTestimonial,
      name: ''
    };
    
    render(<TestimonialCard {...testimonialWithoutName} />);
    
    // Should still render other content
    expect(screen.getByText('"This is an amazing product that exceeded my expectations."')).toBeInTheDocument();
    expect(screen.getByText('CEO, Tech Company')).toBeInTheDocument();
  });

  test('shows question mark for fallback when name is missing', async () => {
    const testimonialWithoutName = {
      ...mockTestimonial,
      name: ''
    };
    
    render(<TestimonialCard {...testimonialWithoutName} />);
    
    const avatar = screen.getByAltText('Customer profile photo');
    
    // Simulate image error
    fireEvent.error(avatar);
    
    await waitFor(() => {
      const initials = screen.getByText('?');
      expect(initials).toBeInTheDocument();
      expect(initials).toHaveClass('avatar-initials');
    });
  });

  test('applies correct CSS classes', () => {
    render(<TestimonialCard {...mockTestimonial} />);
    
    // Check main card class
    const card = document.querySelector('.testimonial-card');
    expect(card).toBeInTheDocument();
    
    // Check quote class
    const quote = document.querySelector('.testimonial-quote');
    expect(quote).toBeInTheDocument();
    
    // Check author section
    const author = document.querySelector('.testimonial-author');
    expect(author).toBeInTheDocument();
    
    // Check avatar container
    const avatarContainer = document.querySelector('.testimonial-avatar-container');
    expect(avatarContainer).toBeInTheDocument();
    
    // Check author info
    const authorInfo = document.querySelector('.testimonial-author-info');
    expect(authorInfo).toBeInTheDocument();
    
    // Check name and description classes
    const name = document.querySelector('.testimonial-name');
    const description = document.querySelector('.testimonial-description');
    expect(name).toBeInTheDocument();
    expect(description).toBeInTheDocument();
  });

  test('quote is rendered as blockquote element', () => {
    render(<TestimonialCard {...mockTestimonial} />);
    
    const quote = screen.getByText('"This is an amazing product that exceeded my expectations."');
    expect(quote.tagName).toBe('BLOCKQUOTE');
    expect(quote).toHaveClass('testimonial-quote');
  });

  test('name is rendered as h4 element', () => {
    render(<TestimonialCard {...mockTestimonial} />);
    
    const name = screen.getByText('John Doe');
    expect(name.tagName).toBe('H4');
    expect(name).toHaveClass('testimonial-name');
  });

  test('description is rendered as paragraph element', () => {
    render(<TestimonialCard {...mockTestimonial} />);
    
    const description = screen.getByText('CEO, Tech Company');
    expect(description.tagName).toBe('P');
    expect(description).toHaveClass('testimonial-description');
  });
});