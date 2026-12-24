import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import StudentsEvolution from './index';

const { lineMock } = vi.hoisted(() => ({
  lineMock: vi.fn(),
}));

vi.mock('react-chartjs-2', () => ({
  Line: (props: unknown) => {
    lineMock(props);
    return <div data-testid="students-evolution-chart" />;
  },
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

  it('should return undefined when chartArea is not available', () => {
    render(<StudentsEvolution />);

    const props = lineMock.mock.calls[0][0] as {
      data: {
        datasets: {
          backgroundColor: (context: unknown) => unknown;
        }[];
      };
    };

    const backgroundColor = props.data.datasets[0].backgroundColor;

    const context = {
      chart: {
        ctx: {
          createLinearGradient: vi.fn(),
        },
        chartArea: undefined,
      },
    };

    expect(backgroundColor(context)).toBeUndefined();
    expect(context.chart.ctx.createLinearGradient).not.toHaveBeenCalled();
  });

  it('should create and return the chart gradient', () => {
    render(<StudentsEvolution />);

    const props = lineMock.mock.calls[0][0] as {
      data: {
        datasets: {
          backgroundColor: (context: unknown) => unknown;
        }[];
      };
    };

    const backgroundColor = props.data.datasets[0].backgroundColor;

    const gradient = {
      addColorStop: vi.fn(),
    };

    const createLinearGradient = vi.fn(() => gradient);

    const context = {
      chart: {
        ctx: {
          createLinearGradient,
        },
        chartArea: {
          top: 10,
          bottom: 200,
        },
      },
    };

    const result = backgroundColor(context);

    expect(createLinearGradient).toHaveBeenCalledWith(0, 10, 0, 200);

    expect(gradient.addColorStop).toHaveBeenCalledWith(
      0,
      'rgba(23, 73, 209, 0.30)',
    );

    expect(gradient.addColorStop).toHaveBeenCalledWith(
      1,
      'rgba(23, 73, 209, 0)',
    );

    expect(result).toBe(gradient);
  });
});
