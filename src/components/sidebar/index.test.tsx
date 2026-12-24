import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import Sidebar from './index';

describe('Sidebar', () => {
  const renderSidebar = (initialRoute: string) =>
    render(
      <MemoryRouter initialEntries={[initialRoute]}>
        <Sidebar />
      </MemoryRouter>,
    );

  it('should render the sidebar', () => {
    renderSidebar('/');

    expect(screen.getByRole('complementary')).toBeInTheDocument();
  });

  it('should render the Gym Manager logo', () => {
    renderSidebar('/');

    expect(screen.getByAltText('GymManager')).toBeInTheDocument();
  });

  it('should render all navigation links', () => {
    renderSidebar('/');

    expect(screen.getByRole('link', { name: /visão geral/i })).toHaveAttribute(
      'href',
      '/',
    );

    expect(screen.getByRole('link', { name: /alunos/i })).toHaveAttribute(
      'href',
      '/alunos',
    );

    expect(screen.getByRole('link', { name: /planos/i })).toHaveAttribute(
      'href',
      '/planos',
    );

    expect(screen.getByRole('link', { name: /relatórios/i })).toHaveAttribute(
      'href',
      '/relatorios',
    );

    expect(
      screen.getByRole('link', { name: /configurações/i }),
    ).toHaveAttribute('href', '/configuracoes');
  });

  it('should render the administrator information', () => {
    renderSidebar('/');

    expect(screen.getByText('Matheus Fernandes')).toBeInTheDocument();
    expect(screen.getByText('Administrador')).toBeInTheDocument();
  });

  it('should mark the overview link as active on the home route', () => {
    renderSidebar('/');

    expect(screen.getByRole('link', { name: /visão geral/i })).toHaveClass(
      'bg-primary',
      'text-white',
    );
  });

  it('should mark the students link as active on the students route', () => {
    renderSidebar('/alunos');

    expect(screen.getByRole('link', { name: /alunos/i })).toHaveClass(
      'bg-primary',
      'text-white',
    );
  });

  it('should mark the plans link as active on the plans route', () => {
    renderSidebar('/planos');

    expect(screen.getByRole('link', { name: /planos/i })).toHaveClass(
      'bg-primary',
      'text-white',
    );
  });

  it('should mark the reports link as active on the reports route', () => {
    renderSidebar('/relatorios');

    expect(screen.getByRole('link', { name: /relatórios/i })).toHaveClass(
      'bg-primary',
      'text-white',
    );
  });

  it('should mark the settings link as active on the settings route', () => {
    renderSidebar('/configuracoes');

    expect(screen.getByRole('link', { name: /configurações/i })).toHaveClass(
      'bg-primary',
      'text-white',
    );
  });

  it('should not mark inactive links with the active styles', () => {
    renderSidebar('/alunos');

    expect(screen.getByRole('link', { name: /visão geral/i })).not.toHaveClass(
      'bg-primary',
      'text-white',
    );

    expect(screen.getByRole('link', { name: /planos/i })).not.toHaveClass(
      'bg-primary',
      'text-white',
    );
  });
});
