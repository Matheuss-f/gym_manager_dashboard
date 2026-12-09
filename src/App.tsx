import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/dashboardLayout';

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route
          path="/"
          element={
            <h1 className="text-3xl font-bold text-primary">Dashboard</h1>
          }
        />

        <Route
          path="/alunos"
          element={<h1 className="text-3xl font-bold text-primary">Alunos</h1>}
        />

        <Route
          path="/planos"
          element={<h1 className="text-3xl font-bold text-primary">Planos</h1>}
        />

        <Route
          path="/relatorios"
          element={
            <h1 className="text-3xl font-bold text-primary">Relatórios</h1>
          }
        />

        <Route
          path="/configuracoes"
          element={
            <h1 className="text-3xl font-bold text-primary">Configurações</h1>
          }
        />
      </Route>
    </Routes>
  );
}

export default App;
