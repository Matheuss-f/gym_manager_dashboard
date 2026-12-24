import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PlansDistribution from './index';

const { doughnutMock } = vi.hoisted(() => ({
  doughnutMock: vi.fn(),
}));

vi.mock('react-chartjs-2', () => ({
  Doughnut: (props: unknown) => {
    doughnutMock(props);
    return <div data-testid="plans-distribution-chart" />;
  },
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

  it('should calculate the correct percentage in the chart formatter', () => {
    render(<PlansDistribution />);

    const props = doughnutMock.mock.calls[0][0] as {
      options: {
        plugins: {
          datalabels: {
            formatter: (
              value: number,
              context: { dataset: { data: number[] } },
            ) => string;
          };
        };
      };
    };

    const formatter = props.options.plugins.datalabels.formatter;

    expect(formatter(45, { dataset: { data: [45, 30, 25] } })).toBe('45%');
    expect(formatter(30, { dataset: { data: [45, 30, 25] } })).toBe('30%');
    expect(formatter(25, { dataset: { data: [45, 30, 25] } })).toBe('25%');
  });
});
