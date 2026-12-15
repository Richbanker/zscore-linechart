import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./ZScoreChart', () => () => null);

test('renders the Z-score chart heading and plot', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /z-score line chart/i })).toBeInTheDocument();
  expect(screen.getByRole('region', { name: /uv and pv by page/i })).toBeInTheDocument();
});
