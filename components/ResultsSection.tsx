import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const ResultsSection: React.FC = () => {
  return (
    <section id="results" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-16 text-center">
          Real Results, Plain English
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="bg-slate-50 p-8 rounded-2xl relative">
              <Quote className="w-10 h-10 text-brand-200 absolute top-6 left-6 -z-0" />
              <p className="text-slate-700 font-medium italic mb-6 relative z-10 pt-4">
                "{t.quote}"
              </p>
              <div className="border-t border-slate-200 pt-4">
                <div className="font-bold text-slate-900">{t.author}</div>
                <div className="text-sm text-slate-500 mb-2">{t.role}</div>
                <div className="inline-block bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded">
                  Outcome: {t.metric}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;