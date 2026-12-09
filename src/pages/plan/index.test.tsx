import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Plans from './index';

describe('Plans', () => {
  it('should render the page title', () => {
    render(<Plans />);

    expect(screen.getByText('Gerenciamento de planos')).toBeInTheDocument();
  });

  it('should render the page description', () => {
    render(<Plans />);

    expect(
      screen.getByText(
        'Gerencie os planos e modalidades oferecidos pela academia.',
      ),
    ).toBeInTheDocument();
  });
});
