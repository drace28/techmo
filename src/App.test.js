import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('@vercel/analytics/react', () => ({ Analytics: () => null }), { virtual: true });

test('renders the redesigned home page', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: /reliable pipes for every flow/i });
  expect(heading).toBeInTheDocument();
});
