import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Dashboard from './index';

describe('Dashboard', () => {
  it('should render the page title', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    );
    expect(screen.getByText('Visão geral')).toBeInTheDocument();
  });

  it('should render the page description', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    );
    expect(
      screen.getByText('Acompanhe o desempenho da sua academia.'),
    ).toBeInTheDocument();
  });

  it('should render all statistic cards', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    );

    expect(screen.getByText('Alunos ativos')).toBeInTheDocument();
    expect(screen.getByText('Novos alunos')).toBeInTheDocument();
    expect(screen.getByText('Taxa de renovação')).toBeInTheDocument();
  });

  it('should render both charts', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    );

    expect(screen.getByText('Evolução de alunos')).toBeInTheDocument();
    expect(screen.getByText('Distribuição de planos')).toBeInTheDocument();
  });

  it('should render the recent students section', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    );

    expect(screen.getByText('Alunos recentes')).toBeInTheDocument();
    expect(screen.getByText('João Silva')).toBeInTheDocument();
    expect(screen.getByText('Maria Oliveira')).toBeInTheDocument();
  });

  it('should render the new student button', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('button', { name: /novo aluno/i }),
    ).toBeInTheDocument();
  });

  it('should navigate to the students page through the view all link', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: /ver todos/i })).toHaveAttribute(
      'href',
      '/alunos',
    );
  });
});
