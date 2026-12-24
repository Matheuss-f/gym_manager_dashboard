import type { StudentStatus } from '../enums/studentStatus';

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  document: string;
  birthDate: string;
  gender: 'Masculino' | 'Feminino' | 'Outro';
  plan: string;
  enrollmentDate: string;
  status: StudentStatus;
}
