
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="px-6 py-4 flex items-center justify-between border-b border-white/5 glass-effect sticky top-0 z-50">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
          <i className="fa-solid fa-chart-line text-white text-xl"></i>
        </div>
        <div>
          <h1 className="text-xl font-black tracking-tight text-white">SENTIX</h1>
          <p className="text-[10px] uppercase tracking-tighter text-slate-400 leading-none">Real-Time Intelligence</p>
        </div>
      </div>
      
      <nav className="hidden md:flex items-center space-x-8">
        <a href="#" className="text-sm font-medium text-emerald-400 border-b-2 border-emerald-400 pb-1">Dashboard</a>
        <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Alerts</a>
        <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Export</a>
        <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Settings</a>
      </nav>

      <div className="flex items-center space-x-4">
        <div className="hidden lg:flex flex-col items-end">
          <span className="text-xs text-slate-400 font-medium">Node Status</span>
          <span className="text-[10px] text-emerald-500 font-bold uppercase">Online & Analyzing</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center cursor-pointer hover:bg-slate-700 transition-colors">
          <i className="fa-solid fa-bell text-xs text-slate-400"></i>
        </div>
      </div>
    </header>
  );
};

export default Header;
