import type { Student } from '../../types/students';
import { studentsMock } from '../../mocks/students';
import { formatDate } from '../../utils/date';
import DateTime from '../../utils/date';

let students = [...studentsMock];

export async function createStudent(
  student: Omit<Student, 'id' | 'enrollmentDate'>,
): Promise<Student> {
  const newStudent: Student = {
    ...student,
    id: crypto.randomUUID(),
    enrollmentDate: formatDate(DateTime.now().toISODate()!),
  };

  students.push(newStudent);

  return newStudent;
}

export async function updateStudent(
  id: string,
  student: Partial<Omit<Student, 'id' | 'enrollmentDate'>>,
): Promise<Student | undefined> {
  const studentIndex = students.findIndex((item) => item.id === id);

  if (studentIndex === -1) {
    return undefined;
  }

  students[studentIndex] = {
    ...students[studentIndex],
    ...student,
  };

  return students[studentIndex];
}

export async function deleteStudent(id: string): Promise<void> {
  students = students.filter((student) => student.id !== id);
}

export async function getStudents(): Promise<Student[]> {
  return [...students];
}
