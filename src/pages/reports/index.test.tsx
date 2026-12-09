import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Reports from './index';

describe('Reports', () => {
  it('should render the page title', () => {
    render(<Reports />);

    expect(screen.getByText('Relatórios')).toBeInTheDocument();
  });

  it('should render the page description', () => {
    render(<Reports />);

    expect(
      screen.getByText(
        'Acompanhe os indicadores e resultados da sua academia.',
      ),
    ).toBeInTheDocument();
  });
});
