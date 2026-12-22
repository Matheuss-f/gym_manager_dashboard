import type { Student } from '../types/students';
import { studentsMock } from '../mocks/students';

let students = [...studentsMock];

export async function createStudent(
  student: Omit<Student, 'id' | 'enrollmentDate'>,
): Promise<Student> {
  const newStudent: Student = {
    ...student,
    id: crypto.randomUUID(),
    enrollmentDate: new Date().toLocaleDateString('pt-BR'),
  };

  students.push(newStudent);

  return newStudent;
}

export async function updateStudent(
  id: string,
  student: Partial<Omit<Student, 'id' | 'enrollmentDate'>>,
) {
  console.log('Atualizando aluno:', id, student);
}

export async function deleteStudent(id: string) {
  console.log('Excluindo aluno:', id);
}

export async function getStudents(): Promise<Student[]> {
  return [...students];
}
