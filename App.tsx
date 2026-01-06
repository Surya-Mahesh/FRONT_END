
import React, { useState, useEffect } from 'react';
import { api } from './services/api';
import { User, UserRole } from './types';
import Layout from './components/Layout';
import DashboardAdmin from './pages/DashboardAdmin';
import DashboardDoctor from './pages/DashboardDoctor';
import PatientDetail from './pages/PatientDetail';
import AllRecordsAdmin from './pages/AllRecordsAdmin';
import MyPatientsDoctor from './pages/MyPatientsDoctor';
import RecentVisitsDoctor from './pages/RecentVisitsDoctor';
import DoctorsAdmin from './pages/DoctorsAdmin';
import PatientsAdmin from './pages/PatientsAdmin';
import LandingPage from './pages/LandingPage';

type View = 'dashboard' | 'all-records' | 'my-patients' | 'recent-visits' | 'doctors' | 'patients';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPatientId, setCurrentPatientId] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [showLogin, setShowLogin] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const savedUser = localStorage.getItem('medfolio_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const user = await api.login(email, password);
      setCurrentUser(user);
      localStorage.setItem('medfolio_user', JSON.stringify(user));
      setShowLogin(false);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPatientId(null);
    setCurrentView('dashboard');
    localStorage.removeItem('medfolio_user');
  };

  const navigateToPatient = (id: string) => {
    setCurrentPatientId(id);
  };

  if (loading) return null;

  // Show Landing Page if not logged in and not trying to login
  if (!currentUser && !showLogin) {
    return <LandingPage onGetStarted={() => setShowLogin(true)} />;
  }

  // Show Login Form
  if (!currentUser && showLogin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
          <button onClick={() => setShowLogin(false)} className="mb-6 text-slate-400 hover:text-sky-600 flex items-center gap-1 text-sm font-medium">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Back to Home
          </button>
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-sky-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">M</div>
            <h1 className="text-2xl font-bold text-slate-900">Sign In</h1>
            <p className="text-slate-500 mt-2">Access your medical portfolio</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 transition-all outline-none text-slate-900"
                placeholder="doctor@hospital.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
              <input 
                type="password" 
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-sky-500 transition-all outline-none text-slate-900"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
            </div>
            
            {error && <p className="text-red-500 text-xs font-medium">{error}</p>}

            <button 
              type="submit" 
              className="w-full bg-sky-600 text-white font-bold py-3 rounded-xl hover:bg-sky-700 active:scale-[0.98] transition-all shadow-lg shadow-sky-100"
            >
              Log In
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 mb-4">Demo Credentials:</p>
            <div className="flex flex-col gap-2">
              <button onClick={() => {setEmail('admin@medfolio.com'); setPassword('admin123')}} className="text-[10px] text-sky-600 hover:underline">Admin: admin@medfolio.com / admin123</button>
              <button onClick={() => {setEmail('sarah@medfolio.com'); setPassword('doc123')}} className="text-[10px] text-sky-600 hover:underline">Doctor: sarah@medfolio.com / doc123</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    if (currentPatientId) {
      return (
        <PatientDetail 
          patientId={currentPatientId} 
          currentUser={currentUser!}
          onBack={() => setCurrentPatientId(null)} 
        />
      );
    }

    if (currentUser!.role === UserRole.ADMIN) {
      switch (currentView) {
        case 'all-records': return <AllRecordsAdmin onSelectPatient={navigateToPatient} />;
        case 'doctors': return <DoctorsAdmin />;
        case 'patients': return <PatientsAdmin onSelectPatient={navigateToPatient} />;
        default: return <DashboardAdmin />;
      }
    }

    // Doctor Views
    switch (currentView) {
      case 'my-patients':
        return <MyPatientsDoctor onPatientSelect={navigateToPatient} />;
      case 'recent-visits':
        return <RecentVisitsDoctor currentUser={currentUser!} onPatientSelect={navigateToPatient} />;
      default:
        return <DashboardDoctor onPatientSelect={navigateToPatient} />;
    }
  };

  return (
    <Layout 
      user={currentUser!} 
      onLogout={handleLogout} 
      activeView={currentView}
      onNavigate={(view) => {
        setCurrentView(view as View);
        setCurrentPatientId(null);
      }}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
