import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import StatCard from './index';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';

describe('StatCard', () => {
  it('should render the title and value correctly', () => {
    render(
      <StatCard
        title="Alunos ativos"
        value="248"
        icon={<PeopleAltOutlinedIcon />}
        percentage={12}
        isPositive={true}
      />,
    );

    expect(screen.getByText('Alunos ativos')).toBeInTheDocument();
    expect(screen.getByText('248')).toBeInTheDocument();
  });

  it('should display a positive percentage indicator', () => {
    render(
      <StatCard
        title="Active students"
        value="248"
        icon={<PeopleAltOutlinedIcon />}
        percentage={12}
        isPositive={true}
      />,
    );

    expect(screen.getByText('+12%')).toBeInTheDocument();
    expect(screen.getByText('em relação ao mês anterior')).toBeInTheDocument();
  });

  it('should display a negative percentage indicator', () => {
    render(
      <StatCard
        title="Active students"
        value="248"
        icon={<PeopleAltOutlinedIcon />}
        percentage={8}
        isPositive={false}
      />,
    );

    expect(screen.getByText('-8%')).toBeInTheDocument();
    expect(screen.getByText('em relação ao mês anterior')).toBeInTheDocument();
  });
});
