import { Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/dashboardLayout';
import Students from './pages/students';
import Plans from './pages/plan';
import Reports from './pages/reports';
import Settings from './pages/settings';
import Dashboard from './pages/dashboard';
import StudentForm from './pages/studentForm';

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/alunos" element={<Students />} />
        <Route path="/planos" element={<Plans />} />
        <Route path="/relatorios" element={<Reports />} />
        <Route path="/configuracoes" element={<Settings />} />
        <Route path="/alunos/novo" element={<StudentForm />} />
        <Route path="/alunos/editar/:id" element={<StudentForm />} />
      </Route>
    </Routes>
  );
}

export default App;
