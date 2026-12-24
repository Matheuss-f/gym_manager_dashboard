import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import StudentsTable from './index';
import StudentStatus from '../../enums/studentStatus';
import type { Student } from '../../types/students';

const mockStudents: Student[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@email.com',
    phone: '(19) 99999-1111',
    document: '123.456.789-00',
    birthDate: '1998-05-12',
    gender: 'Masculino',
    plan: 'Premium',
    enrollmentDate: '05/12/2026',
    status: StudentStatus.ACTIVE,
  },
  {
    id: '2',
    name: 'Leonardo Junior',
    email: 'leo@email.com',
    phone: '(19) 99999-1111',
    document: '123.456.789-00',
    birthDate: '1998-05-12',
    gender: 'Masculino',
    plan: 'Premium',
    enrollmentDate: '05/12/2026',
    status: StudentStatus.INACTIVE,
  },
];

const renderStudentsTable = (onEdit = vi.fn(), onDelete = vi.fn()) => {
  render(
    <StudentsTable
      students={mockStudents}
      onEdit={onEdit}
      onDelete={onDelete}
    />,
  );

  return { onEdit, onDelete };
};

describe('StudentsTable', () => {
  it('should render all table headers', () => {
    renderStudentsTable();

    expect(screen.getByText('Aluno')).toBeInTheDocument();
    expect(screen.getByText('E-mail')).toBeInTheDocument();
    expect(screen.getByText('Plano')).toBeInTheDocument();
    expect(screen.getByText('Data de matrícula')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
  });

  it('should render student information correctly', () => {
    renderStudentsTable();

    expect(screen.getByText('João Silva')).toBeInTheDocument();
    expect(screen.getByText('joao@email.com')).toBeInTheDocument();
    expect(screen.getAllByText('Premium')).toHaveLength(2);
    expect(screen.getAllByText('05/12/2026')).toHaveLength(2);
  });

  it('should generate student initials correctly', () => {
    renderStudentsTable();

    expect(screen.getByText('JS')).toBeInTheDocument();
    expect(screen.getByText('LJ')).toBeInTheDocument();
  });

  it('should display the active student status', () => {
    renderStudentsTable();

    expect(screen.getByText(StudentStatus.ACTIVE)).toHaveClass(
      'bg-green-100',
      'text-green-700',
    );
  });

  it('should display the inactive student status', () => {
    renderStudentsTable();

    expect(screen.getByText(StudentStatus.INACTIVE)).toHaveClass(
      'bg-red-100',
      'text-red-700',
    );
  });

  it('should call onEdit when clicking the edit button', () => {
    const { onEdit } = renderStudentsTable();

    fireEvent.click(screen.getAllByTitle('Editar aluno')[0]);

    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(onEdit).toHaveBeenCalledWith(mockStudents[0]);
  });

  it('should call onDelete when clicking the delete button', () => {
    const { onDelete } = renderStudentsTable();

    fireEvent.click(screen.getAllByTitle('Excluir aluno')[0]);

    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledWith(mockStudents[0]);
  });
});
