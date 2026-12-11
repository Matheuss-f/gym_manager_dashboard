import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import StudentsEvolution from './index';

vi.mock('react-chartjs-2', () => ({
  Line: () => <div data-testid="students-evolution-chart" />,
}));

describe('StudentsEvolution', () => {
  it('should render the chart title', () => {
    render(<StudentsEvolution />);

    expect(screen.getByText('Evolução de alunos')).toBeInTheDocument();
  });

  it('should render the chart description', () => {
    render(<StudentsEvolution />);

    expect(
      screen.getByText(
        'Crescimento da quantidade de alunos nos últimos meses.',
      ),
    ).toBeInTheDocument();
  });

  it('should render the line chart', () => {
    render(<StudentsEvolution />);

    expect(screen.getByTestId('students-evolution-chart')).toBeInTheDocument();
  });
});
