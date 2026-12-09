import { useLocation } from 'react-router-dom';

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
    <header className="flex h-16 items-center justify-between">
      <h1 className="text-xl font-semibold text-text-primary">{title}</h1>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
          MF
        </div>

        <div>
          <p className="text-sm font-semibold text-text-primary">
            Matheus Fernandes
          </p>
          <p className="text-xs text-text-secondary">Administrador</p>
        </div>
      </div>
    </header>
  );
}

export default Header;
