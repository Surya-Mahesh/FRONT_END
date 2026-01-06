
import React from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-white selection:bg-sky-100 selection:text-sky-900">
      {/* Header */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-sky-600 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-sky-700 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-sky-200 group-hover:scale-110 transition-transform">M</div>
            <span className="text-2xl font-black tracking-tighter text-slate-900">MedFolio</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-semibold text-slate-600 hover:text-sky-600 transition-colors">Features</a>
            <a href="#impact" className="text-sm font-semibold text-slate-600 hover:text-sky-600 transition-colors">Impact</a>
            <button 
              onClick={onGetStarted}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold hover:bg-slate-800 transition-all shadow-md active:scale-95 hover:shadow-lg"
            >
              Portal Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-50 rounded-full blur-[120px] opacity-60 animate-pulse"></div>
          <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-indigo-50 rounded-full blur-[100px] opacity-60"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-50 text-sky-700 rounded-full text-xs font-bold uppercase tracking-widest border border-sky-100 animate-bounce">
              <span className="flex h-2 w-2 rounded-full bg-sky-500"></span>
              The Future of Hospital Data
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.05] tracking-tight">
              One Portfolio. <br />
              <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">Complete Care.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-500 leading-relaxed max-w-xl mx-auto lg:mx-0">
              MedFolio empowers hospitals with a unified digital ecosystem where clinical records and administrative workflows converge seamlessly for better patient outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={onGetStarted}
                className="bg-sky-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-sky-700 transition-all shadow-xl shadow-sky-100 hover:-translate-y-1 hover:shadow-sky-200"
              >
                Get Started
              </button>
              <button className="px-10 py-4 rounded-2xl font-bold text-lg text-slate-700 border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                Watch Demo
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
              </button>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-6 pt-6">
              <div className="text-center lg:text-left">
                <p className="text-3xl font-black text-slate-900">99.9%</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">System Uptime</p>
              </div>
              <div className="w-px h-10 bg-slate-200"></div>
              <div className="text-center lg:text-left">
                <p className="text-3xl font-black text-slate-900">256-bit</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Encryption</p>
              </div>
              <div className="w-px h-10 bg-slate-200"></div>
              <div className="text-center lg:text-left">
                <p className="text-3xl font-black text-slate-900">Instant</p>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Record Access</p>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-10 bg-gradient-to-tr from-sky-200 to-indigo-100 rounded-[4rem] blur-3xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
            <div className="relative bg-white border border-slate-200 rounded-[3rem] shadow-2xl p-6 overflow-hidden transform hover:scale-[1.02] transition-transform duration-500">
               <div className="aspect-[4/3] bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center justify-center relative">
                 <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                   <div className="h-2 w-24 bg-slate-200 rounded-full"></div>
                   <div className="h-6 w-6 bg-sky-100 rounded-full animate-pulse"></div>
                 </div>
                 <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-4 w-3/4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-sky-50 rounded-xl"></div>
                        <div className="space-y-2 flex-1">
                            <div className="h-2 w-2/3 bg-slate-100 rounded-full"></div>
                            <div className="h-2 w-1/3 bg-slate-100 rounded-full"></div>
                        </div>
                    </div>
                    <div className="h-16 w-full bg-slate-50 rounded-xl"></div>
                    <div className="flex gap-2">
                        <div className="h-6 w-12 bg-sky-50 rounded-full"></div>
                        <div className="h-6 w-16 bg-emerald-50 rounded-full"></div>
                    </div>
                 </div>
               </div>
               
               <div className="mt-6 flex items-center justify-between">
                 <div className="flex -space-x-2">
                   {[1,2,3,4].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200"></div>)}
                 </div>
                 <div className="flex items-center gap-2">
                   <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Secure Healthcare Network</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="bg-slate-50 py-32 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Built for Clinical Excellence</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">Streamlined workflows for administrators and medical professionals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard 
              icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
              title="Secure Data Vault" 
              desc="Full HIPAA-compliant encryption and role-based access to safeguard every patient portfolio." 
            />
            <FeatureCard 
              icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              title="Visual Timelines" 
              desc="Instantly visualize patient history with smart timelines, making long-term treatment planning efficient." 
            />
            <FeatureCard 
              icon={<svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
              title="Lab Integration" 
              desc="Seamlessly attach and preview medical reports, laboratory results, and imaging directly in-app." 
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-24 pb-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-600/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 lg:col-span-1 space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">M</div>
                <span className="text-xl font-bold tracking-tighter">MedFolio</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
                The leading digital medical portfolio system designed for hospitals committed to clinical excellence and data security.
              </p>
              <div className="flex gap-4">
                <FooterSocial icon={<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>} />
                <FooterSocial icon={<path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>} />
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Platform</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><a href="#" className="hover:text-sky-400 transition-colors">Admin Portal</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Doctor Dashboard</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Health Analytics</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Lab Reports</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Support</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><a href="#" className="hover:text-sky-400 transition-colors">Knowledge Base</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">System Status</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Training Center</a></li>
                <li><a href="#" className="hover:text-sky-400 transition-colors">Security Audit</a></li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Connect</h4>
              <div className="space-y-4 text-sm text-slate-400">
                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-sky-500 transition-colors">
                    <svg className="w-4 h-4 text-sky-500 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  </div>
                  hospital@medfolio.cloud
                </div>
                <p className="text-xs text-slate-500 leading-relaxed mt-4 italic">
                  Available for support 24/7 for critical infrastructure issues.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Global Service Status: Healthy</p>
            </div>
            <p className="text-slate-600 text-[10px] font-medium tracking-wide">© 2024 MedFolio Systems. Designed for Clinical Excellence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) => (
  <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-sky-100 transition-all group">
    <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-600 mb-8 group-hover:bg-sky-600 group-hover:text-white transition-all duration-300">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">{title}</h3>
    <p className="text-slate-500 leading-relaxed text-sm font-medium">{desc}</p>
  </div>
);

const FooterSocial = ({ icon }: { icon: React.ReactNode }) => (
  <a href="#" className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-sky-500 hover:text-white transition-all">
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">{icon}</svg>
  </a>
);

export default LandingPage;
