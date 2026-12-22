import { z } from 'zod';
import studentStatus from '../enums/studentStatus';

export const studentSchema = z.object({
  name: z.string().min(3, 'Informe o nome completo'),
  email: z
    .string()
    .min(1, { error: 'Informe o e-mail' })
    .pipe(z.email({ error: 'E-mail inválido' })),
  phone: z.string().min(1, 'Informe o telefone'),
  document: z.string().min(1, 'Informe o CPF'),
  birthDate: z.string().min(1, 'Informe a data de nascimento'),
  gender: z.enum(['Masculino', 'Feminino', 'Outro'], {
    error: 'Selecione o sexo',
  }),
  plan: z.string().min(1, { error: 'Selecione um plano' }),
  status: z.enum([studentStatus.ACTIVE, studentStatus.INACTIVE], {
    error: 'Selecione um status válido',
  }),
});
