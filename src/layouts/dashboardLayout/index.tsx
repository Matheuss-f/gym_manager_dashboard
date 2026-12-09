import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/sidebar';
import Header from '../../components/header';

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-[#F5F7FC]">
      <Sidebar />
      <main className="min-w-0 flex-1 p-8">
        <Header />
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
