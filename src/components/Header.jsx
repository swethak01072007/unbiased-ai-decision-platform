import React from 'react';
import { ShieldCheck, Activity } from 'lucide-react';

const Header = () => {
  return (
    <header className="flex flex-col md:flex-row items-center justify-between glass-card px-8 py-6 mb-8 gap-4">
      <div className="flex items-center gap-4">
        <div className="bg-gradient-to-br from-brand-500 to-violet-600 p-3 rounded-xl shadow-lg">
          <ShieldCheck className="w-8 h-8 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-600 to-violet-600">
            Unbiased AI
          </h1>
          <p className="text-sm text-slate-500 font-medium tracking-wide">Decision Auditing Platform</p>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 border border-slate-200">
          <Activity className="w-4 h-4 text-emerald-500" />
          <span className="text-sm font-medium text-slate-700">System Secure</span>
        </div>
        
        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-600 to-violet-500 border-2 border-slate-200 shadow-md"></div>
      </div>
    </header>
  );
};

export default Header;
