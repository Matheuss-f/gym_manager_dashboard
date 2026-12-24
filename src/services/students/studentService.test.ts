import { describe, it, expect } from 'vitest';
import {
  createStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} from './studentService';
import { studentsMock } from '../../mocks/students';

describe('studentService', () => {
  describe('getStudents', () => {
    it('should return all registered students', async () => {
      const students = await getStudents();

      expect(students).toEqual(studentsMock);
    });

    it('should return a copy of the students array', async () => {
      const students = await getStudents();

      expect(students).not.toBe(studentsMock);
    });
  });

  describe('createStudent', () => {
    it('should create and register a new student', async () => {
      const studentData = {
        name: 'Matheus Fernandes',
        email: 'matheus@email.com',
        phone: '(19) 99999-1111',
        document: '123.456.789-00',
        birthDate: '2002-05-12',
        gender: 'Masculino' as const,
        plan: 'Premium',
        status: 'Ativo' as const,
      };

      const newStudent = await createStudent(studentData);
      const students = await getStudents();

      expect(newStudent).toMatchObject(studentData);
      expect(newStudent.id).toBeTruthy();
      expect(newStudent.enrollmentDate).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);

      expect(students).toContainEqual(newStudent);
    });
  });

  describe('updateStudent', () => {
    it('should update an existing student', async () => {
      const students = await getStudents();
      const student = students[0];

      const updatedStudent = await updateStudent(student.id, {
        name: 'Matheus Atualizado',
        plan: 'Pro',
      });

      expect(updatedStudent).toMatchObject({
        id: student.id,
        name: 'Matheus Atualizado',
        plan: 'Pro',
      });
    });

    it('should return undefined when student does not exist', async () => {
      const updatedStudent = await updateStudent('invalid-id', {
        name: 'Matheus Atualizado',
      });

      expect(updatedStudent).toBeUndefined();
    });
  });

  describe('deleteStudent', () => {
    it('should delete an existing student', async () => {
      const studentsBeforeDelete = await getStudents();
      const student = studentsBeforeDelete[0];

      await deleteStudent(student.id);

      const studentsAfterDelete = await getStudents();

      expect(studentsAfterDelete).not.toContainEqual(student);
      expect(studentsAfterDelete).toHaveLength(studentsBeforeDelete.length - 1);
    });
  });
});
