import { useLocation } from 'react-router-dom';

import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

function Header() {
  const location = useLocation();

  const titles: Record<string, string> = {
    '/': 'Visão geral',
    '/alunos': 'Alunos',
    '/planos': 'Planos',
    '/relatorios': 'Relatórios',
    '/configuracoes': 'Configurações',
  };

  const title = titles[location.pathname] || 'Visão geral';

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-surface px-8">
      <div className="flex items-center gap-3 text-sm">
        <HomeOutlinedIcon className="text-text-primary" fontSize="small" />

        <span className="text-text-secondary">/</span>

        <span className="font-medium text-text-primary">{title}</span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
            MF
          </div>

          <KeyboardArrowDownIcon className="text-text-secondary" />
        </div>
      </div>
    </header>
  );
}

export default Header;
