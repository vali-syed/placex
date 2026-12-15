import { expect, test } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import App from './App.jsx';

test('renders the placeX title', () => {
  render(
  <MemoryRouter>
    <App />
  </MemoryRouter>
  );
  expect(screen.getByText(/placex/i)).toBeInTheDocument();
});
