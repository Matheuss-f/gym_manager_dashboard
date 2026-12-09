import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Students from './index';

describe('Students', () => {
  it('should render the page title', () => {
    render(<Students />);

    expect(screen.getByText('Gerenciamento de alunos')).toBeInTheDocument();
  });

  it('should render the page description', () => {
    render(<Students />);

    expect(
      screen.getByText('Gerencie os alunos cadastrados na sua academia.'),
    ).toBeInTheDocument();
  });
});
