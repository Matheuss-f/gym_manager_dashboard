import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import StudentsTable from './index';
import StudentStatus from '../../enums/studentStatus';
import type { Student } from '../../types/students';

const mockStudents: Student[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@email.com',
    plan: 'Plano Mensal',
    enrollmentDate: '10/12/2026',
    status: StudentStatus.ACTIVE,
  },
  {
    id: '2',
    name: 'Maria Oliveira',
    email: 'maria@email.com',
    plan: 'Plano Anual',
    enrollmentDate: '05/12/2026',
    status: StudentStatus.INACTIVE,
  },
];

describe('StudentsTable', () => {
  it('should render all table headers', () => {
    render(<StudentsTable students={mockStudents} />);

    expect(screen.getByText('Aluno')).toBeInTheDocument();
    expect(screen.getByText('E-mail')).toBeInTheDocument();
    expect(screen.getByText('Plano')).toBeInTheDocument();
    expect(screen.getByText('Data de matrícula')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
  });

  it('should render student information correctly', () => {
    render(<StudentsTable students={mockStudents} />);

    expect(screen.getByText('João Silva')).toBeInTheDocument();
    expect(screen.getByText('joao@email.com')).toBeInTheDocument();
    expect(screen.getByText('Plano Mensal')).toBeInTheDocument();
    expect(screen.getByText('10/12/2026')).toBeInTheDocument();
  });

  it('should generate student initials correctly', () => {
    render(<StudentsTable students={mockStudents} />);

    expect(screen.getByText('JS')).toBeInTheDocument();
    expect(screen.getByText('MO')).toBeInTheDocument();
  });

  it('should display the active student status', () => {
    render(<StudentsTable students={mockStudents} />);

    expect(screen.getByText(StudentStatus.ACTIVE)).toHaveClass(
      'bg-green-100',
      'text-green-700',
    );
  });

  it('should display the inactive student status', () => {
    render(<StudentsTable students={mockStudents} />);

    expect(screen.getByText(StudentStatus.INACTIVE)).toHaveClass(
      'bg-red-100',
      'text-red-700',
    );
  });
});
