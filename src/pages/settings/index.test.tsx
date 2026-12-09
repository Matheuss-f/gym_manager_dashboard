import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Settings from './index';

describe('Settings', () => {
  it('should render the page title', () => {
    render(<Settings />);

    expect(screen.getByText('Configurações')).toBeInTheDocument();
  });

  it('should render the page description', () => {
    render(<Settings />);

    expect(
      screen.getByText('Gerencie as configurações da sua academia.'),
    ).toBeInTheDocument();
  });
});
