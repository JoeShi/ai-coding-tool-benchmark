import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Footer from './Footer';

// Mock console.log to avoid noise in tests
const mockConsoleLog = jest.spyOn(console, 'log').mockImplementation(() => {});

describe('Footer', () => {
  const mockProps = {
    siteName: 'Test Site',
    linkGroups: [
      {
        topic: 'Product',
        pages: ['Features', 'Pricing', 'Support']
      },
      {
        topic: 'Company',
        pages: ['About', 'Careers', 'Contact']
      }
    ],
    socialIcons: ['facebook', 'instagram', 'linkedin'],
    ctaSection: {
      title: 'Ready to get started?',
      buttons: {
        primary: 'Get Started',
        secondary: 'Learn More'
      }
    }
  };

  afterEach(() => {
    mockConsoleLog.mockClear();
  });

  afterAll(() => {
    mockConsoleLog.mockRestore();
  });

  it('renders without crashing', () => {
    render(<Footer siteName="Test Site" />);
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });

  it('displays site name correctly', () => {
    render(<Footer {...mockProps} />);
    expect(screen.getByText('Test Site')).toBeInTheDocument();
  });

  it('renders CTA section when provided', () => {
    render(<Footer {...mockProps} />);
    
    expect(screen.getByText('Ready to get started?')).toBeInTheDocument();
    expect(screen.getByText('Get Started')).toBeInTheDocument();
    expect(screen.getByText('Learn More')).toBeInTheDocument();
  });

  it('does not render CTA section when not provided', () => {
    const propsWithoutCTA = { ...mockProps };
    delete propsWithoutCTA.ctaSection;
    
    render(<Footer {...propsWithoutCTA} />);
    
    expect(screen.queryByText('Ready to get started?')).not.toBeInTheDocument();
  });

  it('renders link groups correctly', () => {
    render(<Footer {...mockProps} />);
    
    // Check group titles
    expect(screen.getByText('Product')).toBeInTheDocument();
    expect(screen.getByText('Company')).toBeInTheDocument();
    
    // Check individual links
    expect(screen.getByText('Features')).toBeInTheDocument();
    expect(screen.getByText('Pricing')).toBeInTheDocument();
    expect(screen.getByText('Support')).toBeInTheDocument();
    expect(screen.getByText('About')).toBeInTheDocument();
    expect(screen.getByText('Careers')).toBeInTheDocument();
    expect(screen.getByText('Contact')).toBeInTheDocument();
  });

  it('renders social icons', () => {
    render(<Footer {...mockProps} />);
    
    expect(screen.getByLabelText('Visit our facebook page (opens in new window)')).toBeInTheDocument();
    expect(screen.getByLabelText('Visit our instagram page (opens in new window)')).toBeInTheDocument();
    expect(screen.getByLabelText('Visit our linkedin page (opens in new window)')).toBeInTheDocument();
  });

  it('handles CTA button clicks', () => {
    render(<Footer {...mockProps} />);
    
    const primaryButton = screen.getByText('Get Started');
    const secondaryButton = screen.getByText('Learn More');
    
    fireEvent.click(primaryButton);
    fireEvent.click(secondaryButton);
    
    expect(mockConsoleLog).toHaveBeenCalledWith('Footer Primary CTA clicked');
    expect(mockConsoleLog).toHaveBeenCalledWith('Footer Secondary CTA clicked');
  });

  it('creates proper links with correct href attributes', () => {
    render(<Footer {...mockProps} />);
    
    const featuresLink = screen.getByText('Features');
    const aboutLink = screen.getByText('About');
    
    expect(featuresLink).toHaveAttribute('href', '#features');
    expect(aboutLink).toHaveAttribute('href', '#about');
  });

  it('has proper accessibility attributes for links', () => {
    render(<Footer {...mockProps} />);
    
    const featuresLink = screen.getByText('Features');
    expect(featuresLink).toHaveAttribute('aria-label', 'Navigate to Features page');
  });

  it('applies correct CSS classes', () => {
    render(<Footer {...mockProps} />);
    
    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveClass('footer');
    
    const ctaSection = screen.getByText('Ready to get started?').closest('.footer__cta-section');
    expect(ctaSection).toHaveClass('footer__cta-section');
  });

  it('handles empty link groups gracefully', () => {
    const propsWithEmptyGroups = {
      ...mockProps,
      linkGroups: []
    };
    
    render(<Footer {...propsWithEmptyGroups} />);
    
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByText('Test Site')).toBeInTheDocument();
  });

  it('handles missing social icons gracefully', () => {
    const propsWithoutSocial = {
      ...mockProps,
      socialIcons: []
    };
    
    render(<Footer {...propsWithoutSocial} />);
    
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.queryByLabelText(/Visit our .* page/)).not.toBeInTheDocument();
  });

  it('renders separator element', () => {
    render(<Footer {...mockProps} />);
    
    const separator = screen.getByRole('contentinfo').querySelector('.footer__separator');
    expect(separator).toBeInTheDocument();
  });

  it('handles link groups with special characters in page names', () => {
    const propsWithSpecialChars = {
      ...mockProps,
      linkGroups: [
        {
          topic: 'Special',
          pages: ['Terms & Conditions', 'Privacy Policy']
        }
      ]
    };
    
    render(<Footer {...propsWithSpecialChars} />);
    
    const termsLink = screen.getByText('Terms & Conditions');
    const privacyLink = screen.getByText('Privacy Policy');
    
    expect(termsLink).toHaveAttribute('href', '#terms-&-conditions');
    expect(privacyLink).toHaveAttribute('href', '#privacy-policy');
  });
});