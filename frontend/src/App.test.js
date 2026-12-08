import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the placeX title', () => {
  render(<App />);
  expect(screen.getByText(/placex/i)).toBeInTheDocument();
});
