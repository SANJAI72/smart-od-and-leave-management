
import React, { useState, useEffect } from 'react';
import { User, Role } from './types';
import { DUMMY_USERS } from './constants';
import Layout from './components/Layout';
import StudentDashboard from './dashboards/StudentDashboard';
import FacultyDashboard from './dashboards/FacultyDashboard';
import PresidentDashboard from './dashboards/PresidentDashboard';
import HODDashboard from './dashboards/HODDashboard';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoginView, setIsLoginView] = useState(true);
  const [isPageLoading, setIsPageLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('active_user');
    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    setTimeout(() => setIsPageLoading(false), 800);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = DUMMY_USERS.find(u => u.email === email);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('active_user', JSON.stringify(user));
      setError('');
    } else {
      setError('Invalid credentials. Check the demo buttons below.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('active_user');
  };

  if (isPageLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-indigo-600 font-black animate-pulse tracking-tighter">SmartCampus Pro</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-0 sm:p-4 font-sans overflow-hidden">
        <div className="w-full max-w-6xl h-full sm:h-[90vh] bg-white sm:rounded-[2.5rem] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] flex flex-col md:flex-row overflow-hidden border border-white">
          
          {/* Visual Side */}
          <div className="hidden md:flex md:w-5/12 bg-indigo-950 relative overflow-hidden p-12 flex-col justify-between text-white">
            <div className="absolute inset-0 z-0">
               <div className="absolute top-[-10%] left-[-10%] w-80 h-80 bg-indigo-500 rounded-full blur-[100px] opacity-20"></div>
               <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-500 rounded-full blur-[120px] opacity-20"></div>
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            </div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-12">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-900/40">
                   <i className="fas fa-graduation-cap text-indigo-900 text-2xl"></i>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black tracking-tighter leading-none">SmartCampus</span>
                  <span className="text-[10px] font-black text-indigo-400 tracking-[0.3em] uppercase mt-1">Institutional Pro</span>
                </div>
              </div>
              <h2 className="text-5xl font-black leading-[1.1] mb-8 tracking-tighter">
                Manage your <br /> 
                <span className="text-indigo-400">Campus Life</span> <br />
                with Precision.
              </h2>
              <p className="text-indigo-200/80 text-lg font-medium max-w-sm leading-relaxed">
                The unified portal for OD, Leave, and Events. Streamlined for Students, Faculty, and Administration.
              </p>
            </div>

            <div className="relative z-10 space-y-4">
               <div className="p-5 bg-white/5 backdrop-blur-xl rounded-[1.5rem] border border-white/10 flex items-center gap-4 transition-transform hover:scale-105 duration-300">
                  <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center text-indigo-300">
                    <i className="fas fa-bolt"></i>
                  </div>
                  <div>
                    <p className="text-xl font-black leading-none">99.9%</p>
                    <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest mt-1">Uptime SLA</p>
                  </div>
               </div>
               <div className="p-5 bg-white/5 backdrop-blur-xl rounded-[1.5rem] border border-white/10 flex items-center gap-4 transition-transform hover:scale-105 duration-300">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-300">
                    <i className="fas fa-shield-halved"></i>
                  </div>
                  <div>
                    <p className="text-xl font-black leading-none">ISO 27001</p>
                    <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-widest mt-1">Certified Security</p>
                  </div>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="flex-1 p-8 sm:p-12 lg:p-24 flex flex-col justify-center bg-white relative">
            <div className="max-w-md mx-auto w-full">
              <div className="mb-12">
                <h1 className="text-4xl font-black text-slate-900 mb-3 tracking-tighter">
                  {isLoginView ? 'Welcome back' : 'Join the system'}
                </h1>
                <p className="text-slate-500 font-medium">
                  {isLoginView ? 'Access your personalized dashboard' : 'Create your academic profile'}
                </p>
              </div>

              <div className="flex p-1.5 bg-slate-100 rounded-2xl mb-10">
                <button 
                  onClick={() => setIsLoginView(true)}
                  className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${isLoginView ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  SIGN IN
                </button>
                <button 
                  onClick={() => setIsLoginView(false)}
                  className={`flex-1 py-3 rounded-xl text-sm font-black transition-all ${!isLoginView ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  SIGN UP
                </button>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                {!isLoginView && (
                  <div className="animate-in slide-in-from-top-2">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Full Identity</label>
                    <input type="text" className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-bold placeholder:text-slate-300" placeholder="e.g. John Doe" />
                  </div>
                )}
                <div className="group">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Institutional Email</label>
                  <div className="relative">
                    <i className="fas fa-envelope absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors"></i>
                    <input 
                      type="email" required 
                      className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-bold placeholder:text-slate-300" 
                      placeholder="name@college.edu"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                    />
                  </div>
                </div>
                <div className="group">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 ml-1">Access Key</label>
                  <div className="relative">
                    <i className="fas fa-lock absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors"></i>
                    <input 
                      type="password" required 
                      className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none font-bold placeholder:text-slate-300" 
                      placeholder="••••••••"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold border border-red-100 animate-in shake-in">
                    <i className="fas fa-circle-exclamation text-lg"></i> {error}
                  </div>
                )}

                <button type="submit" className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-black py-5 rounded-[1.5rem] shadow-2xl shadow-slate-200 transition-all active:scale-[0.98] flex items-center justify-center gap-3 group uppercase tracking-widest text-xs">
                  {isLoginView ? 'Authenticate Account' : 'Initialize Profile'}
                  <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </button>
              </form>

              <div className="mt-16 pt-10 border-t border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-6 text-center">One-Click Demo Roles</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button onClick={() => setEmail('john@college.edu')} className="px-3 py-3 text-[10px] font-black bg-slate-50 text-slate-600 rounded-xl border border-slate-100 hover:bg-white hover:shadow-lg hover:text-indigo-600 hover:border-indigo-200 transition-all uppercase">Student</button>
                  <button onClick={() => setEmail('alice@college.edu')} className="px-3 py-3 text-[10px] font-black bg-slate-50 text-slate-600 rounded-xl border border-slate-100 hover:bg-white hover:shadow-lg hover:text-indigo-600 hover:border-indigo-200 transition-all uppercase">President</button>
                  <button onClick={() => setEmail('robert@college.edu')} className="px-3 py-3 text-[10px] font-black bg-slate-50 text-slate-600 rounded-xl border border-slate-100 hover:bg-white hover:shadow-lg hover:text-indigo-600 hover:border-indigo-200 transition-all uppercase">Faculty</button>
                  <button onClick={() => setEmail('sarah@college.edu')} className="px-3 py-3 text-[10px] font-black bg-slate-50 text-slate-600 rounded-xl border border-slate-100 hover:bg-white hover:shadow-lg hover:text-indigo-600 hover:border-indigo-200 transition-all uppercase">HOD</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Layout user={currentUser} onLogout={handleLogout}>
      {(activeView) => {
        if (currentUser.role === Role.STUDENT) {
          const viewToTab: Record<string, string> = {
            'Dashboard': 'overview',
            'Apply Leave': 'leave',
            'Apply OD': 'od',
            'Timetable': 'calendar'
          };
          return <StudentDashboard user={currentUser} initialTab={viewToTab[activeView] || 'overview'} />;
        }
        
        if (currentUser.role === Role.FACULTY) {
          const viewToTab: Record<string, string> = {
            'Dashboard': 'pending',
            'Approve Requests': 'pending',
            'Announcements': 'announcement'
          };
          return <FacultyDashboard user={currentUser} initialTab={viewToTab[activeView] || 'pending'} />;
        }

        if (currentUser.role === Role.PRESIDENT) {
           return <PresidentDashboard user={currentUser} activeView={activeView} />;
        }

        if (currentUser.role === Role.HOD) {
           const viewToTab: Record<string, string> = {
             'Dashboard': 'approvals',
             'All Requests': 'approvals',
             'Attendance Reports': 'reports',
             'Dept Announcements': 'approvals'
           };
           return <HODDashboard user={currentUser} initialTab={viewToTab[activeView] || 'approvals'} />;
        }

        return <div className="p-12 bg-white rounded-3xl shadow-sm border border-slate-200 text-center font-bold text-slate-400">Section under active deployment.</div>;
      }}
    </Layout>
  );
};

export default App;
