import { useEffect, useMemo, useState } from 'react';
import {
  TextField,
  MenuItem,
  InputAdornment,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import PersonAddAltOutlinedIcon from '@mui/icons-material/PersonAddAltOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import FilterListOutlinedIcon from '@mui/icons-material/FilterListOutlined';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import StudentsTable from '../../components/studentsTable';
import {
  getStudents,
  deleteStudent,
} from '../../services/students/studentService';
import StudentStatus from '../../enums/studentStatus';
import Button from '../../components/button';
import { useNavigate } from 'react-router-dom';
import type { Student } from '../../types/students';
import ConfirmationModal from '../../components/confirmationModal';
import DateTime from '../../utils/date';

function Students() {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [filters, setFilters] = useState({
    search: '',
    status: 'Todos',
    startDate: '',
    endDate: '',
  });
  const [appliedFilters, setAppliedFilters] = useState(filters);

  useEffect(() => {
    async function loadStudents() {
      const data = await getStudents();
      setStudents(data);
    }

    loadStudents();
  }, []);

  const handleDeleteStudent = (student: Student) => setSelectedStudent(student);
  const navigate = useNavigate();

  const handleConfirmDelete = async () => {
    if (!selectedStudent) return;
    await deleteStudent(selectedStudent.id);
    setStudents((prev) =>
      prev.filter((student) => student.id !== selectedStudent.id),
    );
    setSelectedStudent(null);
  };

  const handleEditStudent = (student: Student) => {
    navigate(`/alunos/editar/${student.id}`);
  };

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesName = student.name
        .toLowerCase()
        .includes(appliedFilters.search.trim().toLowerCase());

      const matchesStatus =
        appliedFilters.status === 'Todos' ||
        student.status === appliedFilters.status;

      const enrollmentDate = DateTime.fromFormat(
        student.enrollmentDate,
        'dd/MM/yyyy',
      );

      const initialDate = appliedFilters.startDate
        ? DateTime.fromISO(appliedFilters.startDate).startOf('day')
        : null;

      const finalDate = appliedFilters.endDate
        ? DateTime.fromISO(appliedFilters.endDate).endOf('day')
        : null;

      const matchesStartDate =
        !initialDate || enrollmentDate.toMillis() >= initialDate.toMillis();

      const matchesEndDate =
        !finalDate || enrollmentDate.toMillis() <= finalDate.toMillis();

      return matchesName && matchesStatus && matchesStartDate && matchesEndDate;
    });
  }, [appliedFilters, students]);

  const handleClearFilters = () => {
    const emptyFilters = {
      search: '',
      status: 'Todos',
      startDate: '',
      endDate: '',
    };

    setFilters(emptyFilters);
    setAppliedFilters(emptyFilters);
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Alunos</h1>
          <p className="mt-1 text-base text-text-secondary">
            Gerencie os alunos cadastrados na sua academia.
          </p>
        </div>
        <Button
          text="Novo aluno"
          onClick={() => navigate('/alunos/novo')}
          icon={<PersonAddAltOutlinedIcon />}
          size="large"
        />
      </div>

      <Accordion
        disableGutters
        elevation={0}
        sx={{
          mt: 4,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: '12px',
          backgroundColor: 'background.paper',
          '&::before': { display: 'none' },
          '&.Mui-expanded': { margin: '32px 0 0' },
        }}
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="filters-content"
          id="filters-header"
        >
          <div className="flex items-center gap-2">
            <FilterListOutlinedIcon className="text-primary" />
            <h2 className="text-base font-semibold text-text-primary">
              Filtros
            </h2>
          </div>
        </AccordionSummary>

        <AccordionDetails>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <TextField
              size="small"
              placeholder="Buscar aluno pelo nome..."
              value={filters.search}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, search: event.target.value }))
              }
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchOutlinedIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              select
              size="small"
              label="Status"
              value={filters.status}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, status: event.target.value }))
              }
            >
              <MenuItem value="Todos">Todos os status</MenuItem>
              <MenuItem value={StudentStatus.ACTIVE}>Ativos</MenuItem>
              <MenuItem value={StudentStatus.INACTIVE}>Inativos</MenuItem>
            </TextField>

            <TextField
              size="small"
              type="date"
              label="Data inicial"
              value={filters.startDate}
              onChange={(event) =>
                setFilters((prev) => ({
                  ...prev,
                  startDate: event.target.value,
                }))
              }
              slotProps={{ inputLabel: { shrink: true } }}
            />

            <TextField
              size="small"
              type="date"
              label="Data final"
              value={filters.endDate}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, endDate: event.target.value }))
              }
              slotProps={{ inputLabel: { shrink: true } }}
            />
          </div>

          <div className="mt-5 flex justify-end gap-3">
            <Button
              text="Limpar filtros"
              onClick={handleClearFilters}
              variant="outlined"
              size="medium"
            />

            <Button
              text="Buscar"
              onClick={() => setAppliedFilters({ ...filters })}
              size="medium"
            />
          </div>
        </AccordionDetails>
      </Accordion>
      <div className="mt-6 rounded-xl border border-border bg-surface p-6">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-text-primary">
            Todos os alunos
          </h2>
          <p className="mt-1 text-sm text-text-secondary">
            {filteredStudents.length}{' '}
            {filteredStudents.length === 1
              ? 'aluno encontrado'
              : 'alunos encontrados'}
          </p>
        </div>

        <StudentsTable
          onEdit={handleEditStudent}
          onDelete={handleDeleteStudent}
          students={filteredStudents}
        />
      </div>
      <ConfirmationModal
        open={!!selectedStudent}
        title="Excluir aluno"
        message={`Tem certeza que deseja excluir o aluno "${selectedStudent?.name}" permanentemente?`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setSelectedStudent(null)}
      />
    </div>
  );
}

export default Students;
