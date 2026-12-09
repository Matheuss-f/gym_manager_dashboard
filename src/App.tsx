import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/dashboardLayout';
import Students from './pages/students';
import Plans from './pages/plan';
import Reports from './pages/reports';
import Settings from './pages/settings';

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

        <Route path="/alunos" element={<Students />} />

        <Route path="/planos" element={<Plans />} />

        <Route path="/relatorios" element={<Reports />} />

        <Route path="/configuracoes" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
