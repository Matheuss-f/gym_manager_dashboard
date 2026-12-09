import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Dashboard from './index';

describe('Dashboard', () => {
  it('should render the page title', () => {
    render(<Dashboard />);

    expect(screen.getByText('Visão geral')).toBeInTheDocument();
  });

  it('should render the page description', () => {
    render(<Dashboard />);

    expect(
      screen.getByText(
        'Acompanhe o desempenho e as atividades da sua academia.',
      ),
    ).toBeInTheDocument();
  });
});
