import { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  MenuItem,
  TextField,
} from '@mui/material';
import Button from '../../components/button';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { studentSchema } from '../../schemas/studentSchema';
import studentStatus from '../../enums/studentStatus';
import { plansMock } from '../../mocks/plans';
import { maskCpf, maskPhone } from '../../utils/masks';
import {
  createStudent,
  getStudents,
  updateStudent,
} from '../../services/students/studentService';
import { useNavigate, useParams } from 'react-router-dom';

type StudentFormData = z.infer<typeof studentSchema>;

function StudentForm() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const [activeStep, setActiveStep] = useState(0);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    trigger,
    reset,
    control,
    formState: { errors },
  } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
    defaultValues: {
      plan: '',
      status: studentStatus.ACTIVE,
    },
  });

  useEffect(() => {
    async function loadStudent() {
      if (!id) return;

      const students = await getStudents();
      const student = students.find((item) => item.id === id);

      if (!student) return;

      reset({
        name: student.name,
        email: student.email,
        phone: student.phone,
        document: student.document,
        birthDate: student.birthDate,
        gender: student.gender,
        plan: student.plan,
        status: student.status,
      });
    }

    loadStudent();
  }, [id, reset]);

  const handleNext = async () => {
    const isValid = await trigger([
      'name',
      'email',
      'phone',
      'document',
      'birthDate',
      'gender',
    ]);

    if (isValid) {
      setActiveStep(1);
    }
  };

  const handleBack = () => {
    setActiveStep(0);
  };

  const onSubmit = async (data: StudentFormData) => {
    const studentData = {
      ...data,
      status: isEditing ? data.status : studentStatus.ACTIVE,
    };

    if (isEditing && id) {
      await updateStudent(id, studentData);
      navigate('/alunos');
      return;
    }

    await createStudent(studentData);
    navigate('/alunos');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary">
              {isEditing ? 'Editar aluno' : 'Novo aluno'}
            </h1>
            <p className="mt-1 text-base text-text-secondary">
              {isEditing
                ? 'Atualize as informações do aluno.'
                : 'Cadastre um novo aluno na sua academia.'}
            </p>
          </div>

          <Button
            text="Voltar"
            onClick={() => navigate('/alunos')}
            variant="outlined"
            size="medium"
          />
        </div>

        <div className="mt-8 mb-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-text-primary">
              Etapa {activeStep + 1} de 2
            </span>
            <span className="text-sm text-text-secondary">
              {activeStep === 0 ? 'Dados pessoais' : 'Dados da matrícula'}
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-primary transition-all duration-500"
              style={{ width: activeStep === 0 ? '50%' : '100%' }}
            />
          </div>
        </div>

        <Accordion
          expanded={activeStep === 0}
          disableGutters
          elevation={0}
          sx={{
            '&::before': {
              display: 'none',
            },
          }}
          className="!mb-4 !rounded-xl !border !border-border !bg-surface"
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />} className="!px-6">
            <div>
              <h2 className="text-lg font-semibold text-text-primary">
                1. Dados pessoais
              </h2>
              <p className="mt-1 text-sm text-text-secondary">
                Informe os dados pessoais do aluno.
              </p>
            </div>
          </AccordionSummary>

          <AccordionDetails className="!px-6 !pb-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <TextField
                label="Nome completo"
                placeholder="Digite o nome completo"
                fullWidth
                size="small"
                {...register('name')}
                error={!!errors.name}
                helperText={errors.name?.message}
              />

              <TextField
                label="E-mail"
                placeholder="Digite o e-mail"
                type="email"
                fullWidth
                size="small"
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message}
              />

              <Controller
                name="phone"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Telefone"
                    placeholder="(00) 00000-0000"
                    fullWidth
                    size="small"
                    onChange={(event) => {
                      field.onChange(maskPhone(event.target.value));
                    }}
                    error={!!errors.phone}
                    helperText={errors.phone?.message}
                  />
                )}
              />

              <Controller
                name="document"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="CPF"
                    placeholder="000.000.000-00"
                    fullWidth
                    size="small"
                    onChange={(event) => {
                      field.onChange(maskCpf(event.target.value));
                    }}
                    error={!!errors.document}
                    helperText={errors.document?.message}
                  />
                )}
              />

              <TextField
                label="Data de nascimento"
                type="date"
                fullWidth
                size="small"
                slotProps={{ inputLabel: { shrink: true } }}
                {...register('birthDate')}
                error={!!errors.birthDate}
                helperText={errors.birthDate?.message}
              />

              <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    value={field.value ?? ''}
                    select
                    label="Sexo"
                    fullWidth
                    size="small"
                    error={!!errors.gender}
                    helperText={errors.gender?.message}
                  >
                    <MenuItem value="Masculino">Masculino</MenuItem>
                    <MenuItem value="Feminino">Feminino</MenuItem>
                    <MenuItem value="Outro">Outro</MenuItem>
                  </TextField>
                )}
              />
            </div>

            <div className="mt-6 flex justify-end">
              <Button text="Próximo passo" onClick={handleNext} size="medium" />
            </div>
          </AccordionDetails>
        </Accordion>

        <Accordion
          expanded={activeStep === 1}
          disableGutters
          elevation={0}
          sx={{
            '&::before': {
              display: 'none',
            },
          }}
          className="!mb-4 !rounded-xl !border !border-border !bg-surface"
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />} className="!px-6">
            <div>
              <h2 className="text-lg font-semibold text-text-primary">
                2. Dados da matrícula
              </h2>
              <p className="mt-1 text-sm text-text-secondary">
                Defina o plano e o status do aluno.
              </p>
            </div>
          </AccordionSummary>

          <AccordionDetails className="!px-6 !pb-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Controller
                name="plan"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Plano"
                    fullWidth
                    size="small"
                    error={!!errors.plan}
                    helperText={errors.plan?.message}
                  >
                    {plansMock.map((plan) => (
                      <MenuItem key={plan.id} value={plan.name}>
                        {plan.name}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />

              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Status"
                    fullWidth
                    size="small"
                    disabled={!isEditing}
                    error={!!errors.status}
                    helperText={errors.status?.message}
                  >
                    <MenuItem value={studentStatus.ACTIVE}>Ativo</MenuItem>
                    <MenuItem value={studentStatus.INACTIVE}>Inativo</MenuItem>
                  </TextField>
                )}
              />
            </div>

            <div className="mt-6 flex flex-col-reverse justify-between gap-3 sm:flex-row">
              <Button
                text="Passo anterior"
                onClick={handleBack}
                variant="outlined"
                size="medium"
              />
              <Button
                text={isEditing ? 'Salvar alterações' : 'Cadastrar aluno'}
                onClick={() => {}}
                type="submit"
                size="medium"
              />
            </div>
          </AccordionDetails>
        </Accordion>
      </div>
    </form>
  );
}

export default StudentForm;
