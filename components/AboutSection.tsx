import React from 'react';
import { FOUNDERS } from '../constants';
import { Lightbulb, MessageCircle, Lock } from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header & Mission */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            About Us
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed mb-8">
            We help small and medium-sized businesses navigate the confusing transition from "old-school digital marketing" to modern, data-driven, AI-assisted growth.
          </p>
          <div className="p-8 bg-white rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-2 h-full bg-brand-500"></div>
             <p className="text-lg text-slate-700 italic font-medium relative z-10">
               "If you’ve ever stared at a marketing report and thought ‘…so what?’, this is for you."
             </p>
          </div>
        </div>

        {/* Philosophy Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-24">
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 bg-blue-100 text-brand-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Fix What You Have</h3>
            <p className="text-slate-600">
              We don't start by asking for more budget. We start by making your existing dollars smarter.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Plain English Only</h3>
            <p className="text-slate-600">
              No jargon. No buzzwords. Just clear explanations of what's working and what isn't.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Advisory, Not Agency</h3>
            <p className="text-slate-600">
              We aren't here to replace your team. We work alongside them to provide the strategy they need.
            </p>
          </div>
        </div>

        {/* Founders Detailed */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-slate-900 mb-16 text-center">Meet The Maestro</h3>
          <div className="space-y-20">
            {FOUNDERS.map((founder, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row gap-12 items-center ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className="w-full md:w-1/3 flex justify-center">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-brand-600 rounded-2xl rotate-3 opacity-20 group-hover:rotate-6 transition-transform duration-300"></div>
                    <img 
                      src={founder.image} 
                      alt={founder.name} 
                      className="relative w-64 h-64 md:w-full md:h-auto rounded-2xl object-cover shadow-lg border-4 border-white"
                    />
                  </div>
                </div>
                <div className="w-full md:w-2/3 text-center md:text-left">
                  <h4 className="text-3xl font-bold text-slate-900 mb-2">{founder.name}</h4>
                  <div className="text-brand-600 font-semibold tracking-wide uppercase text-sm mb-6">{founder.role}</div>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    {founder.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;