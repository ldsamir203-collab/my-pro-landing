import React from 'react';
import LazySection from './LazySection';
import { ArrowRight, Check, X } from 'lucide-react';

const ComparisonSection = () => {
  return (
    <LazySection className="py-24 md:py-36 px-4 bg-gradient-to-b from-black to-gray-950" data-testid="comparison-section">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 flex flex-col gap-8">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white">
            Create workflows <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">10x faster</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
            Skip the manual setup and repetitive configuration. Let AI handle it while you focus on innovation.
          </p>
        </div>

        <div className="glass-emerald rounded-3xl p-10 md:p-14 glow-emerald">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {/* Traditional Process */}
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center border-2 border-red-500/40">
                  <X className="text-red-400 font-bold w-6 h-6" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white">Traditional Process</h3>
              </div>
              
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center shrink-0 mt-1">
                    <span className="text-gray-300 font-bold text-lg">1</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg text-white">Manual Configuration</p>
                    <p className="text-base text-red-400 font-semibold">~45 minutes</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center shrink-0 mt-1">
                    <span className="text-gray-300 font-bold text-lg">2</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg text-white">Multiple Iterations</p>
                    <p className="text-base text-red-400 font-semibold">~30 minutes</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl glass flex items-center justify-center shrink-0 mt-1">
                    <span className="text-gray-300 font-bold text-lg">3</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg text-white">Testing & Debugging</p>
                    <p className="text-base text-red-400 font-semibold">~25 minutes</p>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-red-500/30 bg-red-500/10 -mx-6 px-6 py-5 rounded-xl">
                  <p className="text-2xl font-black text-red-400">Total: 100 minutes</p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block absolute left-1/2 top-20 bottom-20 w-px bg-gradient-to-b from-transparent via-emerald-500/40 to-transparent"></div>

            {/* With Prosperix */}
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center border-2 border-emerald-500/60 glow-emerald">
                  <Check className="text-emerald-400 font-bold w-6 h-6" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white">Using Prosperix</h3>
              </div>
              
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-emerald flex items-center justify-center shrink-0 mt-1">
                    <span className="text-black font-bold text-lg">1</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg text-white">AI Auto-Configuration</p>
                    <p className="text-base text-emerald-400 font-bold">~3 minutes</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-emerald flex items-center justify-center shrink-0 mt-1">
                    <span className="text-black font-bold text-lg">2</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg text-white">One-Click Deploy</p>
                    <p className="text-base text-emerald-400 font-bold">~2 minutes</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-emerald flex items-center justify-center shrink-0 mt-1">
                    <span className="text-black font-bold text-lg">3</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg text-white">Automated Testing</p>
                    <p className="text-base text-emerald-400 font-bold">~5 minutes</p>
                  </div>
                </div>
                
                <div className="pt-6 border-t border-emerald-500/40 bg-gradient-to-r from-emerald-500/15 to-blue-500/15 -mx-6 px-6 py-5 rounded-xl glow-emerald">
                  <p className="text-2xl font-black text-emerald-400">Total: 10 minutes</p>
                  <p className="text-base text-gray-300 mt-2 font-semibold">Save 90 minutes every time!</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <a
              href="#get-started"
              className="inline-flex items-center gap-3 px-10 py-5 text-lg font-bold text-white bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full hover:scale-105 transition-all glow-emerald-intense"
              data-testid="comparison-cta"
            >
              Start Saving Time Today
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </LazySection>
  );
};

export default React.memo(ComparisonSection);