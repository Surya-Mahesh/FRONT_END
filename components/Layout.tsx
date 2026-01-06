
import React from 'react';
import { User, UserRole } from '../types';
import { Icons } from '../constants';

interface LayoutProps {
  user: User;
  onLogout: () => void;
  children: React.ReactNode;
  activeView?: string;
  onNavigate?: (view: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ user, onLogout, children, activeView = 'dashboard', onNavigate }) => {
  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col hidden md:flex">
        <div className="p-6">
          <div className="flex items-center gap-2 text-sky-600 mb-8 cursor-pointer" onClick={() => onNavigate?.('dashboard')}>
            <div className="w-8 h-8 bg-sky-600 rounded-lg flex items-center justify-center text-white font-bold">M</div>
            <span className="text-xl font-bold tracking-tight">MedFolio</span>
          </div>

          <nav className="space-y-1">
            <NavItem 
              icon={<Icons.Dashboard />} 
              label="Dashboard" 
              active={activeView === 'dashboard'} 
              onClick={() => onNavigate?.('dashboard')}
            />
            {user.role === UserRole.ADMIN ? (
              <>
                <NavItem 
                  icon={<Icons.FileText />} 
                  label="All Records" 
                  active={activeView === 'all-records'} 
                  onClick={() => onNavigate?.('all-records')}
                />
                <NavItem 
                  icon={<Icons.Stethoscope />} 
                  label="Doctors" 
                  active={activeView === 'doctors'}
                  onClick={() => onNavigate?.('doctors')}
                />
                <NavItem 
                  icon={<Icons.Patient />} 
                  label="All Patients" 
                  active={activeView === 'patients'}
                  onClick={() => onNavigate?.('patients')}
                />
              </>
            ) : (
              <>
                <NavItem 
                  icon={<Icons.Users />} 
                  label="My Patients" 
                  active={activeView === 'my-patients'}
                  onClick={() => onNavigate?.('my-patients')}
                />
                <NavItem 
                  icon={<Icons.FileText />} 
                  label="Recent Visits" 
                  active={activeView === 'recent-visits'}
                  onClick={() => onNavigate?.('recent-visits')}
                />
              </>
            )}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-2 py-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-medium">
              {user.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold truncate text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500 truncate capitalize">{user.role.toLowerCase()}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-lg transition-colors"
          >
            <Icons.LogOut />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-slate-800 uppercase tracking-wide text-[10px] font-bold">
            {user.role === UserRole.ADMIN ? 'Hospital Management' : `Dr. ${user.name.split(' ').pop()}`}
          </h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                <Icons.Search />
              </span>
              <input 
                type="text" 
                placeholder="Search resources..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-sky-500 transition-all w-64 text-slate-900"
              />
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      active ? 'bg-sky-50 text-sky-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
    }`}
  >
    {icon}
    {label}
  </button>
);

export default Layout;
