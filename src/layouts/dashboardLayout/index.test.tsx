import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import DashboardLayout from './index';

describe('DashboardLayout', () => {
  const renderDashboardLayout = () =>
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<div>Conteúdo da página</div>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

  it('should render the sidebar', () => {
    renderDashboardLayout();

    expect(screen.getByRole('complementary')).toBeInTheDocument();
  });

  it('should render the header', () => {
    renderDashboardLayout();

    expect(screen.getByRole('banner')).toBeInTheDocument();
  });

  it('should render the main content area', () => {
    renderDashboardLayout();

    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('should render the nested route content through Outlet', () => {
    renderDashboardLayout();

    expect(screen.getByText('Conteúdo da página')).toBeInTheDocument();
  });

  it('should render the sidebar navigation links', () => {
    renderDashboardLayout();

    expect(
      screen.getByRole('link', { name: /visão geral/i }),
    ).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /alunos/i })).toBeInTheDocument();
  });
});
