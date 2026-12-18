import React from 'react';
import { render } from '@testing-library/react';
import Home from '../pages/index';

test('renders welcome message', () => {
  const { getByText } = render(<Home />);
  const linkElement = getByText(/Welcome to Telentir Public-Sector Voice Control Center Demo!/i);
  expect(linkElement).toBeInTheDocument();
});