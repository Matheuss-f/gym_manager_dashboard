import StatCard from '../../components/statCard';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import PersonAddAltOutlinedIcon from '@mui/icons-material/PersonAddAltOutlined';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import StudentsEvolution from '../../components/charts/studentsEvolution';
import PlansDistribution from '../../components/charts/plansDistribution';
import type { Student } from '../../types/students';
import StudentStatus from '../../enums/studentStatus';
import StudentsTable from '../../components/studentsTable';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import { Link } from 'react-router-dom';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';

function Dashboard() {
  const students: Student[] = [
    {
      id: '1',
      name: 'João Silva',
      email: 'joao@email.com',
      plan: 'Plano Anual',
      enrollmentDate: '05/12/2026',
      status: StudentStatus.ACTIVE,
    },
    {
      id: '2',
      name: 'Maria Oliveira',
      email: 'maria@email.com',
      plan: 'Plano Mensal',
      enrollmentDate: '04/12/2026',
      status: StudentStatus.ACTIVE,
    },
    {
      id: '3',
      name: 'Pedro Santos',
      email: 'pedro@email.com',
      plan: 'Plano Trimestral',
      enrollmentDate: '03/12/2026',
      status: StudentStatus.INACTIVE,
    },
    {
      id: '4',
      name: 'Ana Costa',
      email: 'ana@email.com',
      plan: 'Plano Anual',
      enrollmentDate: '02/12/2026',
      status: StudentStatus.ACTIVE,
    },
  ];
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Visão geral</h1>
          <p className="mt-1 text-base text-text-secondary">
            Acompanhe o desempenho da sua academia.
          </p>
        </div>
        <button className="flex items-center cursor-pointer gap-2 rounded-xl bg-primary px-8 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover">
          <span className="text-lg">+</span>
          Novo aluno
        </button>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Alunos ativos"
          value="248"
          icon={<GroupsOutlinedIcon />}
          percentage={8}
          isPositive={true}
        />
        <StatCard
          title="Novos alunos"
          value="32"
          icon={<PersonAddAltOutlinedIcon />}
          percentage={12}
          isPositive={true}
        />
        <StatCard
          title="Taxa de renovação"
          value="87%"
          icon={<TrendingUpOutlinedIcon />}
          percentage={2}
          isPositive={false}
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-[3fr_2fr]">
        <StudentsEvolution />
        <PlansDistribution />
      </div>
      <div className="mt-6 rounded-xl border border-border bg-surface p-6">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <PeopleAltOutlinedIcon
                className="text-primary"
                fontSize="small"
              />
              <h2 className="text-lg font-semibold text-text-primary">
                Alunos recentes
              </h2>
            </div>
            <p className="mt-1 text-sm text-text-secondary">
              Confira as últimas matrículas da sua academia.
            </p>
          </div>
          <Link
            to="/alunos"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
          >
            Ver todos
            <ArrowForwardOutlinedIcon fontSize="small" />
          </Link>
        </div>
        <StudentsTable students={students} />
      </div>
    </div>
  );
}

export default Dashboard;
