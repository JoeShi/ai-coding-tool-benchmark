import { render, screen } from '@testing-library/react';
import App from './App';

test('renders landing page with hero title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Landing page title/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders landing page with navigation', () => {
  render(<App />);
  const navigationElement = screen.getByRole('navigation');
  expect(navigationElement).toBeInTheDocument();
});
