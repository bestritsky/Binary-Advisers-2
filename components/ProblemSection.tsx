import React from 'react';
import { AlertCircle, FileBarChart, Search } from 'lucide-react';

const ProblemSection: React.FC = () => {
  return (
    <section id="problem" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Does this sound familiar?
          </h2>
          <p className="text-lg text-slate-600">
            Most businesses we talk to aren't failing. They're just frustrated by a lack of clarity in a changing world.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Card 1 */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-lg flex items-center justify-center mb-6">
              <FileBarChart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              "We get reports, but no answers."
            </h3>
            <p className="text-slate-600">
              You receive monthly PDFs full of clicks, impressions, and CTRs, but you can't connect any of it to actual revenue or new customers.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mb-6">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              "Is our SEO actually working?"
            </h3>
            <p className="text-slate-600">
              You've been paying a retainer for years. Traffic is flat. You suspect you're paying for activity, not outcomes, but don't know how to prove it.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mb-6">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              "What about this AI thing?"
            </h3>
            <p className="text-slate-600">
              You know AI is changing marketing, but nobody explains <em>how</em> it helps your specific business without trying to sell you a generic chatbot.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;