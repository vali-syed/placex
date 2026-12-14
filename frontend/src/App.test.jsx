import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('renders the placeX title', () => {
  render(<App />);
  expect(screen.getByText(/placex/i)).toBeInTheDocument();
});
