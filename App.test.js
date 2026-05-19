import { render, screen } from '@testing-library/react';
import App from './App';

test('renders sastreria title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Gestión/i);
  expect(titleElement).toBeInTheDocument();
});
