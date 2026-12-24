import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';

import StudentForm from './index';
import studentStatus from '../../enums/studentStatus';
import type { Student } from '../../types/students';

const { getStudentsMock, createStudentMock, updateStudentMock } = vi.hoisted(
  () => ({
    getStudentsMock: vi.fn(),
    createStudentMock: vi.fn(),
    updateStudentMock: vi.fn(),
  }),
);

vi.mock('../../services/students/studentService', () => ({
  getStudents: getStudentsMock,
  createStudent: createStudentMock,
  updateStudent: updateStudentMock,
}));

const mockStudent: Student = {
  id: '1',
  name: 'João Silva',
  email: 'joao@email.com',
  phone: '(19) 99999-1111',
  document: '111.111.111-11',
  birthDate: '1995-05-10',
  gender: 'Masculino',
  plan: 'Premium',
  enrollmentDate: '05/12/2026',
  status: studentStatus.ACTIVE,
};

function CurrentPath() {
  const location = useLocation();

  return <span data-testid="current-path">{location.pathname}</span>;
}

function renderStudentForm(initialRoute = '/alunos/novo') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <Routes>
        <Route path="/alunos/novo" element={<StudentForm />} />
        <Route path="/alunos/editar/:id" element={<StudentForm />} />
        <Route path="*" element={<CurrentPath />} />
      </Routes>
    </MemoryRouter>,
  );
}

async function fillPersonalData() {
  fireEvent.change(screen.getByLabelText('Nome completo'), {
    target: { value: 'Maria Oliveira' },
  });

  fireEvent.change(screen.getByLabelText('E-mail'), {
    target: { value: 'maria@email.com' },
  });

  fireEvent.change(screen.getByLabelText('Telefone'), {
    target: { value: '(19) 99999-2222' },
  });

  fireEvent.change(screen.getByLabelText('CPF'), {
    target: { value: '222.222.222-22' },
  });

  fireEvent.change(screen.getByLabelText('Data de nascimento'), {
    target: { value: '1998-08-15' },
  });

  fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Sexo' }));

  fireEvent.click(await screen.findByRole('option', { name: 'Feminino' }));
}

async function goToEnrollmentStep() {
  await fillPersonalData();

  fireEvent.click(screen.getByRole('button', { name: 'Próximo passo' }));

  await screen.findByText('Etapa 2 de 2');
}

async function selectPlan(planName = 'Básico') {
  fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Plano' }));

  fireEvent.click(await screen.findByRole('option', { name: planName }));
}

describe('StudentForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();

    getStudentsMock.mockResolvedValue([mockStudent]);
    createStudentMock.mockResolvedValue({
      ...mockStudent,
      id: '2',
    });
    updateStudentMock.mockResolvedValue(mockStudent);
  });

  it('should render the new student title', () => {
    renderStudentForm();

    expect(
      screen.getByRole('heading', { name: 'Novo aluno' }),
    ).toBeInTheDocument();
  });

  it('should render the new student description', () => {
    renderStudentForm();

    expect(
      screen.getByText('Cadastre um novo aluno na sua academia.'),
    ).toBeInTheDocument();
  });

  it('should render the personal information fields', () => {
    renderStudentForm();

    expect(screen.getByLabelText('Nome completo')).toBeInTheDocument();
    expect(screen.getByLabelText('E-mail')).toBeInTheDocument();
    expect(screen.getByLabelText('Telefone')).toBeInTheDocument();
    expect(screen.getByLabelText('CPF')).toBeInTheDocument();
    expect(screen.getByLabelText('Data de nascimento')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Sexo' })).toBeInTheDocument();
  });

  it('should render the first step initially', () => {
    renderStudentForm();

    expect(screen.getByText('Etapa 1 de 2')).toBeInTheDocument();
    expect(screen.getByText('Dados pessoais')).toBeInTheDocument();
  });

  it('should display validation errors when advancing with empty fields', async () => {
    renderStudentForm();

    fireEvent.click(screen.getByRole('button', { name: 'Próximo passo' }));

    expect(
      await screen.findByText('Informe o nome completo'),
    ).toBeInTheDocument();

    expect(screen.getByText('Informe o e-mail')).toBeInTheDocument();
    expect(screen.getByText('Informe o telefone')).toBeInTheDocument();
    expect(screen.getByText('Informe o CPF')).toBeInTheDocument();
    expect(
      screen.getByText('Informe a data de nascimento'),
    ).toBeInTheDocument();
    expect(screen.getByText('Selecione o sexo')).toBeInTheDocument();
  });

  it('should display an error when the email is invalid', async () => {
    renderStudentForm();

    fireEvent.change(screen.getByLabelText('Nome completo'), {
      target: { value: 'Maria Oliveira' },
    });

    fireEvent.change(screen.getByLabelText('E-mail'), {
      target: { value: 'email-invalido' },
    });

    fireEvent.change(screen.getByLabelText('Telefone'), {
      target: { value: '19999992222' },
    });

    fireEvent.change(screen.getByLabelText('CPF'), {
      target: { value: '22222222222' },
    });

    fireEvent.change(screen.getByLabelText('Data de nascimento'), {
      target: { value: '1998-08-15' },
    });

    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Sexo' }));

    fireEvent.click(await screen.findByRole('option', { name: 'Feminino' }));

    fireEvent.click(screen.getByRole('button', { name: 'Próximo passo' }));

    expect(await screen.findByText('E-mail inválido')).toBeInTheDocument();
  });

  it('should advance to the enrollment step when personal data is valid', async () => {
    renderStudentForm();

    await goToEnrollmentStep();

    expect(screen.getByText('Etapa 2 de 2')).toBeInTheDocument();
    expect(screen.getByText('Dados da matrícula')).toBeInTheDocument();
  });

  it('should return to the personal information step', async () => {
    renderStudentForm();

    await goToEnrollmentStep();

    fireEvent.click(screen.getByRole('button', { name: 'Passo anterior' }));

    expect(screen.getByText('Etapa 1 de 2')).toBeInTheDocument();
    expect(screen.getByText('Dados pessoais')).toBeInTheDocument();
  });

  it('should render the enrollment fields', async () => {
    renderStudentForm();

    await goToEnrollmentStep();

    expect(screen.getByRole('combobox', { name: 'Plano' })).toBeInTheDocument();
    expect(
      screen.getByRole('combobox', { name: 'Status' }),
    ).toBeInTheDocument();
  });

  it('should disable the status field when creating a student', async () => {
    renderStudentForm();

    await goToEnrollmentStep();

    expect(screen.getByRole('combobox', { name: 'Status' })).toHaveAttribute(
      'aria-disabled',
      'true',
    );
  });

  it('should create a student and navigate to the students page', async () => {
    renderStudentForm();

    await goToEnrollmentStep();
    await selectPlan('Básico');

    fireEvent.click(screen.getByRole('button', { name: 'Cadastrar aluno' }));

    await waitFor(() => {
      expect(createStudentMock).toHaveBeenCalledTimes(1);
    });

    expect(createStudentMock).toHaveBeenCalledWith({
      name: 'Maria Oliveira',
      email: 'maria@email.com',
      phone: '(19) 99999-2222',
      document: '222.222.222-22',
      birthDate: '1998-08-15',
      gender: 'Feminino',
      plan: 'Básico',
      status: studentStatus.ACTIVE,
    });

    expect(await screen.findByTestId('current-path')).toHaveTextContent(
      '/alunos',
    );
  });

  it('should navigate to the students page when clicking back', () => {
    renderStudentForm();

    fireEvent.click(screen.getByRole('button', { name: 'Voltar' }));

    expect(screen.getByTestId('current-path')).toHaveTextContent('/alunos');
  });

  it('should render the edit student title', async () => {
    renderStudentForm('/alunos/editar/1');

    expect(
      await screen.findByRole('heading', { name: 'Editar aluno' }),
    ).toBeInTheDocument();
  });

  it('should render the edit student description', async () => {
    renderStudentForm('/alunos/editar/1');

    expect(
      await screen.findByText('Atualize as informações do aluno.'),
    ).toBeInTheDocument();
  });

  it('should load the existing student data when editing', async () => {
    renderStudentForm('/alunos/editar/1');

    expect(await screen.findByDisplayValue('João Silva')).toBeInTheDocument();
    expect(screen.getByDisplayValue('joao@email.com')).toBeInTheDocument();
    expect(screen.getByDisplayValue('(19) 99999-1111')).toBeInTheDocument();
    expect(screen.getByDisplayValue('111.111.111-11')).toBeInTheDocument();
    expect(screen.getByDisplayValue('1995-05-10')).toBeInTheDocument();

    expect(getStudentsMock).toHaveBeenCalledTimes(1);
  });

  it('should not load a student when creating a new student', () => {
    renderStudentForm();

    expect(getStudentsMock).not.toHaveBeenCalled();
  });

  it('should not fill the form when the student does not exist', async () => {
    getStudentsMock.mockResolvedValue([]);

    renderStudentForm('/alunos/editar/999');

    await waitFor(() => {
      expect(getStudentsMock).toHaveBeenCalledTimes(1);
    });

    expect(screen.getByLabelText('Nome completo')).toHaveValue('');
  });

  it('should enable the status field when editing a student', async () => {
    renderStudentForm('/alunos/editar/1');

    await screen.findByDisplayValue('João Silva');

    await goToEnrollmentStep();

    expect(screen.getByRole('combobox', { name: 'Status' })).toBeEnabled();
  });

  it('should save the edited student and navigate to the students page', async () => {
    renderStudentForm('/alunos/editar/1');

    await screen.findByDisplayValue('João Silva');

    await goToEnrollmentStep();
    await selectPlan('Premium');

    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Status' }));

    fireEvent.click(await screen.findByRole('option', { name: 'Inativo' }));

    fireEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }));

    await waitFor(() => {
      expect(updateStudentMock).toHaveBeenCalledTimes(1);
    });

    expect(updateStudentMock).toHaveBeenCalledWith('1', {
      name: 'Maria Oliveira',
      email: 'maria@email.com',
      phone: '(19) 99999-2222',
      document: '222.222.222-22',
      birthDate: '1998-08-15',
      gender: 'Feminino',
      plan: 'Premium',
      status: studentStatus.INACTIVE,
    });

    expect(await screen.findByTestId('current-path')).toHaveTextContent(
      '/alunos',
    );
  });
});
