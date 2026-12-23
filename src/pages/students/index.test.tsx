import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Students from './index';

const renderStudents = () =>
  render(
    <MemoryRouter>
      <Students />
    </MemoryRouter>,
  );

describe('Students', () => {
  it('should render the page title', () => {
    renderStudents();

    expect(screen.getByText('Alunos')).toBeInTheDocument();
  });

  it('should render the page description', () => {
    renderStudents();

    expect(
      screen.getByText('Gerencie os alunos cadastrados na sua academia.'),
    ).toBeInTheDocument();
  });
});
