import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PlansDistribution from './index';

vi.mock('react-chartjs-2', () => ({
  Doughnut: () => <div data-testid="plans-distribution-chart" />,
}));

describe('PlansDistribution', () => {
  it('should render the chart title and description', () => {
    render(<PlansDistribution />);

    expect(screen.getByText('Distribuição de planos')).toBeInTheDocument();
    expect(
      screen.getByText('Alunos distribuídos por modalidade de plano.'),
    ).toBeInTheDocument();
  });

  it('should render all plan names and student quantities', () => {
    render(<PlansDistribution />);

    expect(screen.getByText('Plano Mensal')).toBeInTheDocument();
    expect(screen.getByText('45 alunos')).toBeInTheDocument();

    expect(screen.getByText('Plano Trimestral')).toBeInTheDocument();
    expect(screen.getByText('30 alunos')).toBeInTheDocument();

    expect(screen.getByText('Plano Anual')).toBeInTheDocument();
    expect(screen.getByText('25 alunos')).toBeInTheDocument();
  });

  it('should display the correct percentage for each plan', () => {
    render(<PlansDistribution />);

    expect(screen.getByText('45%')).toBeInTheDocument();
    expect(screen.getByText('30%')).toBeInTheDocument();
    expect(screen.getByText('25%')).toBeInTheDocument();
  });

  it('should render the doughnut chart', () => {
    render(<PlansDistribution />);

    expect(screen.getByTestId('plans-distribution-chart')).toBeInTheDocument();
  });
});
