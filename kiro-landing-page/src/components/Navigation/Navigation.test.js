import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Navigation from './Navigation';

describe('Navigation Component', () => {
  const defaultProps = {
    siteName: 'Test Site',
    navItems: ['Home', 'About', 'Contact'],
    ctaText: 'Get Started'
  };

  test('renders navigation component', () => {
    render(<Navigation {...defaultProps} />);
    
    const navigation = screen.getByRole('navigation');
    expect(navigation).toBeInTheDocument();
  });

  test('displays site name correctly', () => {
    render(<Navigation {...defaultProps} />);
    
    const siteName = screen.getByText('Test Site');
    expect(siteName).toBeInTheDocument();
    expect(siteName).toHaveClass('navigation__site-name');
  });

  test('renders all navigation items', () => {
    render(<Navigation {...defaultProps} />);
    
    defaultProps.navItems.forEach(item => {
      const navLink = screen.getByText(item);
      expect(navLink).toBeInTheDocument();
      expect(navLink).toHaveClass('navigation__nav-link');
    });
  });

  test('renders CTA button with correct text', () => {
    render(<Navigation {...defaultProps} />);
    
    const ctaButton = screen.getByRole('button', { name: /get started/i });
    expect(ctaButton).toBeInTheDocument();
    expect(ctaButton).toHaveClass('navigation__cta-button');
    expect(ctaButton).toHaveClass('btn');
    expect(ctaButton).toHaveClass('btn-primary');
  });

  test('navigation links have correct href attribute', () => {
    render(<Navigation {...defaultProps} />);
    
    const homeLink = screen.getByRole('menuitem', { name: /navigate to home/i });
    const aboutLink = screen.getByRole('menuitem', { name: /navigate to about/i });
    const contactLink = screen.getByRole('menuitem', { name: /navigate to contact/i });
    
    expect(homeLink).toHaveAttribute('href', '#home');
    expect(aboutLink).toHaveAttribute('href', '#about');
    expect(contactLink).toHaveAttribute('href', '#contact');
  });

  test('renders correct number of navigation items', () => {
    render(<Navigation {...defaultProps} />);
    
    const navItems = screen.getAllByRole('none');
    expect(navItems).toHaveLength(defaultProps.navItems.length);
  });

  test('handles empty navigation items array', () => {
    const propsWithEmptyNav = {
      ...defaultProps,
      navItems: []
    };
    
    render(<Navigation {...propsWithEmptyNav} />);
    
    const siteName = screen.getByText('Test Site');
    const ctaButton = screen.getByRole('button', { name: /get started/i });
    
    expect(siteName).toBeInTheDocument();
    expect(ctaButton).toBeInTheDocument();
    
    const navItems = screen.queryAllByRole('none');
    expect(navItems).toHaveLength(0);
  });

  test('applies correct CSS classes', () => {
    render(<Navigation {...defaultProps} />);
    
    const navigation = screen.getByRole('navigation');
    expect(navigation).toHaveClass('navigation');
    
    const navList = screen.getByRole('menubar');
    expect(navList).toHaveClass('navigation__nav-list');
  });

  test('navigation structure is accessible', () => {
    render(<Navigation {...defaultProps} />);
    
    // Check for proper semantic structure
    const navigation = screen.getByRole('navigation');
    const menubar = screen.getByRole('menubar');
    const links = screen.getAllByRole('link');
    const button = screen.getByRole('button');
    
    expect(navigation).toBeInTheDocument();
    expect(menubar).toBeInTheDocument();
    expect(links).toHaveLength(2); // site name + skip link (nav items are menuitem role, not link)
    expect(button).toBeInTheDocument();
  });

  test('renders with different prop values', () => {
    const customProps = {
      siteName: 'Custom Site Name',
      navItems: ['Products', 'Services', 'Blog', 'Support'],
      ctaText: 'Sign Up Now'
    };
    
    render(<Navigation {...customProps} />);
    
    expect(screen.getByText('Custom Site Name')).toBeInTheDocument();
    expect(screen.getByText('Products')).toBeInTheDocument();
    expect(screen.getByText('Services')).toBeInTheDocument();
    expect(screen.getByText('Blog')).toBeInTheDocument();
    expect(screen.getByText('Support')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign up now/i })).toBeInTheDocument();
  });
});