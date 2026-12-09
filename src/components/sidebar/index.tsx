import { NavLink } from 'react-router-dom';

import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import logo from '../../assets/logo-gym-manager.png';

function Sidebar() {
  return (
    <aside className="flex h-screen w-60 flex-col border-r border-slate-200 bg-white p-5">
      <div className="flex items-center justify-center gap-2">
        <img
          src={logo}
          alt="GymManager"
          className="block h-25 w-48 object-contain"
        />
      </div>
      <nav className="mt-12 flex flex-col gap-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
              isActive
                ? 'bg-primary text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`
          }
        >
          <DashboardOutlinedIcon />
          <span>Visão geral</span>
        </NavLink>

        <NavLink
          to="/alunos"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
              isActive
                ? 'bg-primary text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`
          }
        >
          <GroupsOutlinedIcon />
          <span>Alunos</span>
        </NavLink>

        <NavLink
          to="/planos"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
              isActive
                ? 'bg-primary text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`
          }
        >
          <AssignmentOutlinedIcon />
          <span>Planos</span>
        </NavLink>

        <NavLink
          to="/relatorios"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
              isActive
                ? 'bg-primary text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`
          }
        >
          <BarChartOutlinedIcon />
          <span>Relatórios</span>
        </NavLink>

        <NavLink
          to="/configuracoes"
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
              isActive
                ? 'bg-primary text-white'
                : 'text-slate-700 hover:bg-slate-100'
            }`
          }
        >
          <SettingsOutlinedIcon />
          <span>Configurações</span>
        </NavLink>
      </nav>

      <div className="mt-auto border-t border-slate-200 pt-5">
        <p className="text-sm font-semibold text-slate-900">
          Matheus Fernandes
        </p>

        <p className="text-xs text-slate-500">Administrador</p>
      </div>
    </aside>
  );
}

export default Sidebar;
