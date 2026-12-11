import type { StudentStatus } from '../enums/studentStatus';

export interface Student {
  id: string;
  name: string;
  email: string;
  plan: string;
  enrollmentDate: string;
  status: StudentStatus;
}
