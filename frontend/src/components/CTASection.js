import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-blue-600 to-blue-800 relative overflow-hidden" data-testid="cta-section">
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-grid-white/10 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.5))] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="flex flex-col gap-8 items-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Ready to transform your workflow?
          </h2>
          
          <p className="text-xl md:text-2xl text-blue-100 max-w-2xl">
            Join thousands of teams already using Prosperix to automate their work and achieve more.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <a
              href="#get-started"
              className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-blue-600 bg-white rounded-full hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
              data-testid="cta-primary"
            >
              Start free trial
              <ArrowRight className="w-5 h-5" />
            </a>
            
            <a
              href="#demo"
              className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-white border-2 border-white rounded-full hover:bg-white/10 transition-all"
              data-testid="cta-secondary"
            >
              Watch demo
            </a>
          </div>
          
          <p className="text-sm text-blue-200">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default React.memo(CTASection);