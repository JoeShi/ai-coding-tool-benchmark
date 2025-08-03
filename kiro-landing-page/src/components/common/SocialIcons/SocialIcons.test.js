import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SocialIcons from './SocialIcons';

// Mock console.log to avoid noise in tests
const mockConsoleLog = jest.spyOn(console, 'log').mockImplementation(() => {});

describe('SocialIcons', () => {
  afterEach(() => {
    mockConsoleLog.mockClear();
  });

  afterAll(() => {
    mockConsoleLog.mockRestore();
  });

  it('renders without crashing', () => {
    render(<SocialIcons />);
    const container = document.querySelector('.social-icons');
    expect(container).toBeInTheDocument();
  });

  it('renders social icons when provided', () => {
    const icons = ['facebook', 'instagram', 'linkedin'];
    render(<SocialIcons icons={icons} />);
    
    const socialButtons = screen.getAllByRole('button');
    expect(socialButtons).toHaveLength(3);
    
    expect(screen.getByLabelText('Visit our facebook page (opens in new window)')).toBeInTheDocument();
    expect(screen.getByLabelText('Visit our instagram page (opens in new window)')).toBeInTheDocument();
    expect(screen.getByLabelText('Visit our linkedin page (opens in new window)')).toBeInTheDocument();
  });

  it('renders correct images for each social icon', () => {
    const icons = ['facebook', 'youtube'];
    render(<SocialIcons icons={icons} />);
    
    const socialButtons = screen.getAllByRole('button');
    expect(socialButtons).toHaveLength(2);
    
    // Check that buttons have correct aria-labels
    expect(screen.getByLabelText('Visit our facebook page (opens in new window)')).toBeInTheDocument();
    expect(screen.getByLabelText('Visit our youtube page (opens in new window)')).toBeInTheDocument();
    
    // Check that images have correct src attributes (they have empty alt text now)
    const images = document.querySelectorAll('.lazy-image__img');
    expect(images[0]).toHaveAttribute('src', '/images/facebook-icon.svg');
    expect(images[1]).toHaveAttribute('src', '/images/youtube-icon.svg');
  });

  it('handles click events on social icons', () => {
    const icons = ['linkedin'];
    render(<SocialIcons icons={icons} />);
    
    const linkedinButton = screen.getByLabelText('Visit our linkedin page (opens in new window)');
    fireEvent.click(linkedinButton);
    
    expect(mockConsoleLog).toHaveBeenCalledWith('Navigate to linkedin');
  });

  it('applies correct CSS classes', () => {
    const icons = ['facebook'];
    render(<SocialIcons icons={icons} />);
    
    const container = document.querySelector('.social-icons');
    expect(container).toHaveClass('social-icons');
    
    const button = screen.getByRole('button');
    expect(button).toHaveClass('social-icon');
    
    const lazyImageContainer = document.querySelector('.lazy-image');
    expect(lazyImageContainer).toHaveClass('social-icon__image');
  });

  it('renders empty container when no icons provided', () => {
    render(<SocialIcons icons={[]} />);
    
    const container = document.querySelector('.social-icons');
    expect(container).toBeInTheDocument();
    expect(container).toBeEmptyDOMElement();
  });

  it('handles multiple clicks on different icons', () => {
    const icons = ['facebook', 'instagram'];
    render(<SocialIcons icons={icons} />);
    
    const facebookButton = screen.getByLabelText('Visit our facebook page (opens in new window)');
    const instagramButton = screen.getByLabelText('Visit our instagram page (opens in new window)');
    
    fireEvent.click(facebookButton);
    fireEvent.click(instagramButton);
    
    expect(mockConsoleLog).toHaveBeenCalledWith('Navigate to facebook');
    expect(mockConsoleLog).toHaveBeenCalledWith('Navigate to instagram');
    expect(mockConsoleLog).toHaveBeenCalledTimes(2);
  });

  it('has proper accessibility attributes', () => {
    const icons = ['youtube'];
    render(<SocialIcons icons={icons} />);
    
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('aria-label', 'Visit our youtube page (opens in new window)');
    
    // Images now have empty alt text and role="presentation"
    const image = document.querySelector('.lazy-image__img');
    expect(image).toHaveAttribute('alt', '');
    
    const lazyImageContainer = document.querySelector('.lazy-image');
    expect(lazyImageContainer).toHaveAttribute('role', 'presentation');
  });

  it('handles full path icons correctly', () => {
    const icons = ['/images/facebook-icon.svg', '/images/linkedin-icon.svg'];
    render(<SocialIcons icons={icons} />);
    
    const facebookButton = screen.getByLabelText('Visit our facebook page (opens in new window)');
    const linkedinButton = screen.getByLabelText('Visit our linkedin page (opens in new window)');
    
    expect(facebookButton).toBeInTheDocument();
    expect(linkedinButton).toBeInTheDocument();
    
    const images = document.querySelectorAll('.lazy-image__img');
    expect(images[0]).toHaveAttribute('src', '/images/facebook-icon.svg');
    expect(images[1]).toHaveAttribute('src', '/images/linkedin-icon.svg');
  });

  it('handles mixed icon formats', () => {
    const icons = ['facebook', '/images/instagram-icon.svg'];
    render(<SocialIcons icons={icons} />);
    
    const facebookButton = screen.getByLabelText('Visit our facebook page (opens in new window)');
    const instagramButton = screen.getByLabelText('Visit our instagram page (opens in new window)');
    
    expect(facebookButton).toBeInTheDocument();
    expect(instagramButton).toBeInTheDocument();
    
    const images = document.querySelectorAll('.lazy-image__img');
    expect(images[0]).toHaveAttribute('src', '/images/facebook-icon.svg');
    expect(images[1]).toHaveAttribute('src', '/images/instagram-icon.svg');
  });
});