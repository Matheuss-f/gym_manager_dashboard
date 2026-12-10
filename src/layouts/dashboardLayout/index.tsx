import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/sidebar';
import Header from '../../components/header';

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex min-w-0 flex-1 flex-col">
        <Header />

        <div className="flex-1 p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
