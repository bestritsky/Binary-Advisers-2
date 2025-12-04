import React from 'react';
import { Check } from 'lucide-react';
import { SERVICE_TIERS } from '../constants';

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Clear Pricing. No Long-Term Contracts.
          </h2>
          <p className="text-lg text-slate-600">
            We focus on fixing what you have first. Most clients save more than the cost of the audit in the first 90 days.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
          {SERVICE_TIERS.map((tier, idx) => (
            <div 
              key={idx} 
              className={`relative bg-white rounded-2xl p-8 border ${tier.recommended ? 'border-brand-500 shadow-xl scale-105 z-10' : 'border-slate-200 shadow-sm'}`}
            >
              {tier.recommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-600 text-white text-sm font-bold px-4 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-xl font-bold text-slate-900 mb-2">{tier.title}</h3>
              
              <div className="mb-4 flex items-baseline gap-3">
                {tier.originalPrice && (
                  <span className="text-xl font-bold text-slate-400 line-through decoration-red-500 decoration-2">
                    {tier.originalPrice}
                  </span>
                )}
                <span className="text-3xl font-bold text-slate-900">{tier.price}</span>
              </div>

              <p className="text-slate-500 mb-8 h-12">{tier.description}</p>
              
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-slate-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <a 
                href="#contact" 
                className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                  tier.recommended 
                    ? 'bg-brand-600 text-white hover:bg-brand-700' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;