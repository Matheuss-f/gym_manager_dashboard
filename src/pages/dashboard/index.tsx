import StatCard from '../../components/statCard';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import PersonAddAltOutlinedIcon from '@mui/icons-material/PersonAddAltOutlined';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import StudentsEvolution from '../../components/charts/studentsEvolution';
import PlansDistribution from '../../components/charts/plansDistribution';
import { studentsMock } from '../../mocks/students';
import StudentsTable from '../../components/studentsTable';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import { Link } from 'react-router-dom';
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';

function Dashboard() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Visão geral</h1>
          <p className="mt-1 text-base text-text-secondary">
            Acompanhe o desempenho da sua academia.
          </p>
        </div>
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
        <StudentsTable
          students={studentsMock}
          onEdit={() => {}}
          onDelete={() => {}}
        />
      </div>
    </div>
  );
}

export default Dashboard;
