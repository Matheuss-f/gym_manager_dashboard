import StatCard from '../../components/statCard';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import PersonAddAltOutlinedIcon from '@mui/icons-material/PersonAddAltOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import StudentsEvolution from '../../components/charts/studentsEvolution';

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
        <button className="flex items-center gap-2 rounded-xl bg-primary px-8 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover">
          <span className="text-lg">+</span>
          Novo aluno
        </button>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Alunos ativos"
          value="248"
          icon={<GroupsOutlinedIcon />}
        />
        <StatCard
          title="Novos alunos"
          value="32"
          icon={<PersonAddAltOutlinedIcon />}
        />
        <StatCard
          title="Planos disponíveis"
          value="6"
          icon={<AssignmentOutlinedIcon />}
        />
        <StatCard
          title="Taxa de renovação"
          value="87%"
          icon={<TrendingUpOutlinedIcon />}
        />
      </div>
      <div className="mt-6">
        <StudentsEvolution />
      </div>
    </div>
  );
}

export default Dashboard;
