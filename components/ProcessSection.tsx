import React from 'react';
import { Ear, ScanSearch, Map } from 'lucide-react';

const ProcessSection: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            A Simple 3-Step Checkup
          </h2>
          <p className="text-lg text-slate-400">
            We don't need months to figure this out. We use modern tools to diagnose your situation quickly.
          </p>
        </div>

        {/* 3 Step Process */}
        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-800 -z-10 transform scale-x-75"></div>

          {/* Step 1 */}
          <div className="relative flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-8 border-4 border-slate-900 shadow-xl">
              <Ear className="w-10 h-10 text-brand-400" />
            </div>
            <h3 className="text-xl font-bold mb-4">1. Listen</h3>
            <p className="text-slate-400 max-w-xs">
              A 20-minute intake call. We learn your goals, frustrations, and get read-only access to your data. No heavy lifting for you.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-8 border-4 border-slate-900 shadow-xl">
              <ScanSearch className="w-10 h-10 text-brand-400" />
            </div>
            <h3 className="text-xl font-bold mb-4">2. Diagnose</h3>
            <p className="text-slate-400 max-w-xs">
              We run your data through our analysis tools. We identify wasted spend, broken funnels, and missed opportunities.
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-8 border-4 border-slate-900 shadow-xl">
              <Map className="w-10 h-10 text-brand-400" />
            </div>
            <h3 className="text-xl font-bold mb-4">3. Plan</h3>
            <p className="text-slate-400 max-w-xs">
              We deliver a simple "Stop, Fix, Double Down" roadmap and walk you through it in plain English.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;