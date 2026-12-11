import StudentStatus from '../../enums/studentStatus';
import type { Student } from '../../types/students';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

interface StudentsTableProps {
  students: Student[];
}

function StudentsTable({ students }: StudentsTableProps) {
  const getInitials = (name: string) => {
    return name
      .trim()
      .split(' ')
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };
  return (
    <TableContainer>
      <Table>
        <TableHead>
          <TableRow className="bg-background">
            <TableCell className="border-b border-border px-4 py-3 text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Aluno
            </TableCell>
            <TableCell className="border-b border-border px-4 py-3 text-xs font-semibold uppercase tracking-wide text-text-secondary">
              E-mail
            </TableCell>
            <TableCell className="border-b border-border px-4 py-3 text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Plano
            </TableCell>
            <TableCell className="border-b border-border px-4 py-3 text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Data de matrícula
            </TableCell>
            <TableCell className="border-b border-border px-4 py-3 text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Status
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {students.map((student) => (
            <TableRow
              key={student.id}
              className="transition-colors hover:bg-background"
            >
              <TableCell className="border-b border-border px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-primary">
                    {getInitials(student.name)}
                  </div>
                  <span className="text-sm font-medium text-text-primary">
                    {student.name}
                  </span>
                </div>
              </TableCell>
              <TableCell className="border-b border-border px-4 py-3 text-sm text-text-secondary">
                {student.email}
              </TableCell>
              <TableCell className="border-b border-border px-4 py-3 text-sm text-text-primary">
                {student.plan}
              </TableCell>
              <TableCell className="border-b border-border px-4 py-3 text-sm text-text-secondary">
                {student.enrollmentDate}
              </TableCell>
              <TableCell className="border-b border-border px-4 py-3 text-sm">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                    student.status === StudentStatus.ACTIVE
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {student.status}
                </span>{' '}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default StudentsTable;
