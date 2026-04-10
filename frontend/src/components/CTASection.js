import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="relative py-24 md:py-36 overflow-hidden" data-testid="cta-section">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-blue-900/20 to-black"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
      
      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <div className="glass-emerald rounded-3xl p-12 md:p-16 glow-emerald">
          <div className="flex flex-col gap-8 items-center">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight">
              Ready to transform your workflow?
            </h2>
            
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl leading-relaxed">
              Join thousands of teams already using Prosperix to automate their work and achieve 10x productivity.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 items-center mt-6">
              <a
                href="#get-started"
                className="group inline-flex items-center gap-3 px-10 py-5 text-lg font-bold text-white bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full hover:scale-105 transition-all glow-emerald-intense"
                data-testid="cta-primary"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href="#demo"
                className="inline-flex items-center gap-3 px-10 py-5 text-lg font-bold text-white glass rounded-full hover:glass-blue transition-all"
                data-testid="cta-secondary"
              >
                Schedule Demo
              </a>
            </div>
            
            <div className="flex items-center gap-8 mt-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(CTASection);