import React, { useState } from 'react';

const ContactSection: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto items-center">
          
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Stop the Guesswork.
            </h2>
            <p className="text-slate-400 text-lg mb-8">
              Book a 30-minute introductory chat. No sales pitch, just a conversation to see if we're a fit to help you clean up your marketing.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                <span>Review your current goals</span>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                <span>Discuss specific frustrations</span>
              </div>
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-2 h-2 rounded-full bg-brand-500"></div>
                <span>Get a clear price quote</span>
              </div>
            </div>
          </div>

          <div className="bg-white text-slate-900 p-8 rounded-2xl shadow-2xl">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input type="text" required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none" placeholder="Jane Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Work Email</label>
                  <input type="email" required className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none" placeholder="jane@company.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Company Website</label>
                  <input type="url" className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none" placeholder="company.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Primary Frustration</label>
                  <textarea rows={3} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none" placeholder="e.g. Unclear ROI on ads..."></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-600 text-white font-bold py-3 rounded-lg hover:bg-brand-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Request Chat'}
                </button>
              </form>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-slate-600">We'll be in touch within 24 hours to schedule your chat.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;