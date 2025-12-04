import React from 'react';
import { BarChart3 } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 text-white p-1.5 rounded-lg">
              <BarChart3 className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-slate-200 tracking-tight">
              Binary<span className="text-brand-500">Advisers</span>
            </span>
          </div>

          <div className="text-sm text-center md:text-right">
            <p>&copy; {new Date().getFullYear()} Binary Advisers. All rights reserved.</p>
            <p className="mt-2 text-slate-500">
              Made for business owners, not algorithms.
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;