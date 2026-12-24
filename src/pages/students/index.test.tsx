import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';

import Students from './index';
import StudentStatus from '../../enums/studentStatus';
import type { Student } from '../../types/students';

const { getStudentsMock, deleteStudentMock } = vi.hoisted(() => ({
  getStudentsMock: vi.fn(),
  deleteStudentMock: vi.fn(),
}));

vi.mock('../../services/students/studentService', () => ({
  getStudents: getStudentsMock,
  deleteStudent: deleteStudentMock,
}));

const mockStudents: Student[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@email.com',
    phone: '(19) 99999-1111',
    document: '11111111111',
    birthDate: '1995-05-10',
    gender: 'Masculino',
    plan: 'Premium',
    enrollmentDate: '05/12/2026',
    status: StudentStatus.ACTIVE,
  },
  {
    id: '2',
    name: 'Maria Oliveira',
    email: 'maria@email.com',
    phone: '(19) 99999-2222',
    document: '22222222222',
    birthDate: '1998-08-15',
    gender: 'Feminino',
    plan: 'Pro',
    enrollmentDate: '10/12/2026',
    status: StudentStatus.INACTIVE,
  },
  {
    id: '3',
    name: 'Pedro Santos',
    email: 'pedro@email.com',
    phone: '(19) 99999-3333',
    document: '33333333333',
    birthDate: '1992-03-20',
    gender: 'Masculino',
    plan: 'Básico',
    enrollmentDate: '15/12/2026',
    status: StudentStatus.ACTIVE,
  },
];

function CurrentPath() {
  const location = useLocation();

  return <span data-testid="current-path">{location.pathname}</span>;
}

function renderStudents() {
  return render(
    <MemoryRouter initialEntries={['/alunos']}>
      <Routes>
        <Route path="/alunos" element={<Students />} />
        <Route path="*" element={<CurrentPath />} />
      </Routes>
    </MemoryRouter>,
  );
}

async function openFilters() {
  fireEvent.click(screen.getByText('Filtros'));
  await screen.findByPlaceholderText('Buscar aluno pelo nome...');
}

async function applyFilters() {
  fireEvent.click(screen.getByText('Buscar'));
  await waitFor(() => {
    expect(screen.getByText(/aluno[s]? encontrado[s]?/i)).toBeInTheDocument();
  });
}

describe('Students', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    getStudentsMock.mockResolvedValue([...mockStudents]);
    deleteStudentMock.mockResolvedValue(undefined);
  });

  it('should render the page title', async () => {
    renderStudents();

    expect(await screen.findByText('Alunos')).toBeInTheDocument();
  });

  it('should render the page description', async () => {
    renderStudents();

    expect(
      await screen.findByText(
        'Gerencie os alunos cadastrados na sua academia.',
      ),
    ).toBeInTheDocument();
  });

  it('should load and display the students', async () => {
    renderStudents();

    expect(await screen.findByText('João Silva')).toBeInTheDocument();
    expect(screen.getByText('Maria Oliveira')).toBeInTheDocument();
    expect(screen.getByText('Pedro Santos')).toBeInTheDocument();

    expect(getStudentsMock).toHaveBeenCalledTimes(1);
  });

  it('should navigate to the new student page', async () => {
    renderStudents();

    await screen.findByText('João Silva');

    fireEvent.click(screen.getByText('Novo aluno'));

    expect(screen.getByTestId('current-path')).toHaveTextContent(
      '/alunos/novo',
    );
  });

  it('should navigate to the edit student page', async () => {
    renderStudents();

    await screen.findByText('João Silva');

    fireEvent.click(screen.getAllByTitle('Editar aluno')[0]);

    expect(screen.getByTestId('current-path')).toHaveTextContent(
      '/alunos/editar/1',
    );
  });

  it('should filter students by name', async () => {
    renderStudents();

    await screen.findByText('João Silva');
    await openFilters();

    fireEvent.change(screen.getByPlaceholderText('Buscar aluno pelo nome...'), {
      target: { value: 'João' },
    });

    await applyFilters();

    expect(screen.getByText('João Silva')).toBeInTheDocument();
    expect(screen.queryByText('Maria Oliveira')).not.toBeInTheDocument();
    expect(screen.queryByText('Pedro Santos')).not.toBeInTheDocument();
  });

  it('should filter students by status', async () => {
    renderStudents();

    await screen.findByText('João Silva');
    await openFilters();

    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Status' }));

    fireEvent.click(await screen.findByRole('option', { name: 'Ativos' }));

    await applyFilters();

    expect(screen.getByText('João Silva')).toBeInTheDocument();
    expect(screen.getByText('Pedro Santos')).toBeInTheDocument();
    expect(screen.queryByText('Maria Oliveira')).not.toBeInTheDocument();
  });

  it('should filter students by enrollment date range', async () => {
    renderStudents();

    await screen.findByText('João Silva');
    await openFilters();

    fireEvent.change(screen.getByLabelText('Data inicial'), {
      target: { value: '2026-12-10' },
    });

    fireEvent.change(screen.getByLabelText('Data final'), {
      target: { value: '2026-12-15' },
    });

    await applyFilters();

    expect(screen.queryByText('João Silva')).not.toBeInTheDocument();
    expect(screen.getByText('Maria Oliveira')).toBeInTheDocument();
    expect(screen.getByText('Pedro Santos')).toBeInTheDocument();
  });

  it('should clear all filters', async () => {
    renderStudents();

    await screen.findByText('João Silva');
    await openFilters();

    fireEvent.change(screen.getByPlaceholderText('Buscar aluno pelo nome...'), {
      target: { value: 'João' },
    });

    await applyFilters();

    expect(screen.queryByText('Maria Oliveira')).not.toBeInTheDocument();

    fireEvent.click(screen.getByText('Limpar filtros'));

    expect(screen.getByText('João Silva')).toBeInTheDocument();
    expect(screen.getByText('Maria Oliveira')).toBeInTheDocument();
    expect(screen.getByText('Pedro Santos')).toBeInTheDocument();
  });

  it('should display the singular result count when only one student is found', async () => {
    renderStudents();

    await screen.findByText('João Silva');
    await openFilters();

    fireEvent.change(screen.getByPlaceholderText('Buscar aluno pelo nome...'), {
      target: { value: 'João' },
    });

    await applyFilters();

    expect(screen.getByText('1 aluno encontrado')).toBeInTheDocument();
  });

  it('should display the plural result count when multiple students are found', async () => {
    renderStudents();

    await screen.findByText('João Silva');

    expect(screen.getByText('3 alunos encontrados')).toBeInTheDocument();
  });

  it('should open the confirmation modal when deleting a student', async () => {
    renderStudents();

    await screen.findByText('João Silva');

    fireEvent.click(screen.getAllByTitle('Excluir aluno')[0]);

    expect(
      screen.getByRole('heading', { name: 'Excluir aluno' }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Tem certeza que deseja excluir o aluno "João Silva"/),
    ).toBeInTheDocument();
  });

  it('should close the confirmation modal when canceling deletion', async () => {
    renderStudents();

    await screen.findByText('João Silva');

    fireEvent.click(screen.getAllByTitle('Excluir aluno')[0]);

    fireEvent.click(screen.getByText('Cancelar'));

    await waitFor(() => {
      expect(
        screen.queryByRole('heading', { name: 'Excluir aluno' }),
      ).not.toBeInTheDocument();
    });

    expect(deleteStudentMock).not.toHaveBeenCalled();
    expect(screen.getByText('João Silva')).toBeInTheDocument();
  });

  it('should delete the selected student when confirming deletion', async () => {
    renderStudents();

    await screen.findByText('João Silva');

    fireEvent.click(screen.getAllByTitle('Excluir aluno')[0]);

    fireEvent.click(screen.getByText('Excluir'));

    await waitFor(() => {
      expect(deleteStudentMock).toHaveBeenCalledWith('1');
    });

    await waitFor(() => {
      expect(screen.queryByText('João Silva')).not.toBeInTheDocument();
    });

    expect(screen.getByText('Maria Oliveira')).toBeInTheDocument();
    expect(screen.getByText('Pedro Santos')).toBeInTheDocument();
  });
});
