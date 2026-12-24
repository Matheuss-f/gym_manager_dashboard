import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import Header from './index';

describe('Header', () => {
  const renderHeader = (initialRoute: string) =>
    render(
      <MemoryRouter initialEntries={[initialRoute]}>
        <Header />
      </MemoryRouter>,
    );

  it('should render the header', () => {
    renderHeader('/');

    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('should render the user initials', () => {
    renderHeader('/');

    expect(screen.getByText('MF')).toBeInTheDocument();
  });

  it('should render the overview title on the home route', () => {
    renderHeader('/');

    expect(screen.getByText('Visão geral')).toBeInTheDocument();
  });

  it('should render the students title on the students route', () => {
    renderHeader('/alunos');

    expect(screen.getByText('Alunos')).toBeInTheDocument();
  });

  it('should render the plans title on the plans route', () => {
    renderHeader('/planos');

    expect(screen.getByText('Planos')).toBeInTheDocument();
  });

  it('should render the reports title on the reports route', () => {
    renderHeader('/relatorios');

    expect(screen.getByText('Relatórios')).toBeInTheDocument();
  });

  it('should render the settings title on the settings route', () => {
    renderHeader('/configuracoes');

    expect(screen.getByText('Configurações')).toBeInTheDocument();
  });

  it('should render the overview title for an unknown route', () => {
    renderHeader('/rota-inexistente');

    expect(screen.getByText('Visão geral')).toBeInTheDocument();
  });

  it('should render the breadcrumb separator', () => {
    renderHeader('/alunos');

    expect(screen.getByText('/')).toBeInTheDocument();
  });
});
