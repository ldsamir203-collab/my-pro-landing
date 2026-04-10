import React from 'react';
import LazySection from './LazySection';
import { ArrowRight } from 'lucide-react';

const ComparisonSection = () => {
  return (
    <LazySection className="py-20 md:py-32 px-4 bg-gradient-to-b from-white to-blue-50" data-testid="comparison-section">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 flex flex-col gap-6">
          <h2 className="text-3xl md:text-5xl font-semibold text-gray-900">
            Create workflows 10x faster
          </h2>
          <p className="text-lg md:text-2xl text-gray-600 max-w-3xl mx-auto">
            Skip the manual setup and repetitive configuration. Let AI handle it.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {/* Without Prosperix */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                  <span className="text-red-600 font-bold text-lg">×</span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">Standard Process</h3>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-gray-600 font-semibold">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Manual Configuration</p>
                    <p className="text-sm text-gray-500">~45 minutes</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-gray-600 font-semibold">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Multiple Iterations</p>
                    <p className="text-sm text-gray-500">~30 minutes</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-gray-600 font-semibold">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Testing & Debugging</p>
                    <p className="text-sm text-gray-500">~25 minutes</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-xl font-bold text-gray-900">Total: 100 minutes</p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block absolute left-1/2 top-12 bottom-12 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>

            {/* With Prosperix */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <span className="text-green-600 font-bold text-lg">✓</span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900">Using Prosperix</h3>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-blue-600 font-semibold">1</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">AI Auto-Configuration</p>
                    <p className="text-sm text-green-600 font-medium">~3 minutes</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-blue-600 font-semibold">2</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">One-Click Deploy</p>
                    <p className="text-sm text-green-600 font-medium">~2 minutes</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-blue-600 font-semibold">3</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Automated Testing</p>
                    <p className="text-sm text-green-600 font-medium">~5 minutes</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-blue-200 bg-blue-50 -mx-6 px-6 py-4 rounded-lg">
                  <p className="text-xl font-bold text-blue-600">Total: 10 minutes</p>
                  <p className="text-sm text-gray-600 mt-1">90 minutes saved!</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href="#get-started"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-all shadow-lg"
              data-testid="comparison-cta"
            >
              Start saving time today
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </LazySection>
  );
};

export default React.memo(ComparisonSection);