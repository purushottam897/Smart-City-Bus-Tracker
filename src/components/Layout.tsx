import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';

export default function Layout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <TopNavbar />
      <div className="flex gap-4 p-3 md:p-4">
        <Sidebar />
        <main className="min-w-0 flex-1 px-1 py-3 md:px-3">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
