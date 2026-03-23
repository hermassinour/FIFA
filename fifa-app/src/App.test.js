import { render, screen } from '@testing-library/react';
import App from './App';

test('renders player cards heading', () => {
  render(<App />);
  const headingElement = screen.getByText(/cartes de joueurs/i);
  expect(headingElement).toBeInTheDocument();
});
