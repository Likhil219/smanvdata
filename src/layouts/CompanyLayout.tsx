import { Outlet } from 'react-router-dom';

export default function CompanyLayout() {
  return (
    <main className="w-full min-h-screen">
      <Outlet />
    </main>
  );
}

