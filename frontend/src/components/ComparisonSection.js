import React from 'react';
import LazySection from './LazySection';
import { ArrowLeft, Check, X } from 'lucide-react';

const ComparisonSection = () => {
  return (
    <LazySection className="py-20 md:py-32 px-4 bg-gradient-to-b from-dark to-dark-secondary" data-testid="comparison-section">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 flex flex-col gap-6">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            إنشاء سير عمل أسرع 10 مرات
          </h2>
          <p className="text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto">
            تخطى الإعداد اليدوي والتكوين المتكرر. دع الذكاء الاصطناعي يتعامل مع ذلك.
          </p>
        </div>

        <div className="bg-dark-tertiary rounded-2xl border border-emerald-500/20 p-8 md:p-12 glow-emerald">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/30">
                  <X className="text-red-400 font-bold w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">العملية التقليدية</h3>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-dark flex items-center justify-center shrink-0 mt-1 border border-gray-700">
                    <span className="text-gray-400 font-bold">1</span>
                  </div>
                  <div>
                    <p className="font-bold text-white">التكوين اليدوي</p>
                    <p className="text-sm text-red-400">حوالي 45 دقيقة</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-dark flex items-center justify-center shrink-0 mt-1 border border-gray-700">
                    <span className="text-gray-400 font-bold">2</span>
                  </div>
                  <div>
                    <p className="font-bold text-white">تكرارات متعددة</p>
                    <p className="text-sm text-red-400">حوالي 30 دقيقة</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-dark flex items-center justify-center shrink-0 mt-1 border border-gray-700">
                    <span className="text-gray-400 font-bold">3</span>
                  </div>
                  <div>
                    <p className="font-bold text-white">الاختبار وإصلاح الأخطاء</p>
                    <p className="text-sm text-red-400">حوالي 25 دقيقة</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-red-500/20 bg-red-500/5 -mx-6 px-6 py-4 rounded-lg">
                  <p className="text-xl font-bold text-red-400">الإجمالي: 100 دقيقة</p>
                </div>
              </div>
            </div>

            <div className="hidden md:block absolute left-1/2 top-12 bottom-12 w-px bg-gradient-to-b from-transparent via-emerald-500/30 to-transparent"></div>

            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/50 glow-emerald">
                  <Check className="text-emerald-400 font-bold w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">باستخدام Prosperix</h3>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-emerald flex items-center justify-center shrink-0 mt-1">
                    <span className="text-black font-bold">1</span>
                  </div>
                  <div>
                    <p className="font-bold text-white">التكوين التلقائي بالذكاء الاصطناعي</p>
                    <p className="text-sm text-emerald-400 font-bold">حوالي 3 دقائق</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-emerald flex items-center justify-center shrink-0 mt-1">
                    <span className="text-black font-bold">2</span>
                  </div>
                  <div>
                    <p className="font-bold text-white">النشر بنقرة واحدة</p>
                    <p className="text-sm text-emerald-400 font-bold">حوالي دقيقتين</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-emerald flex items-center justify-center shrink-0 mt-1">
                    <span className="text-black font-bold">3</span>
                  </div>
                  <div>
                    <p className="font-bold text-white">الاختبار التلقائي</p>
                    <p className="text-sm text-emerald-400 font-bold">حوالي 5 دقائق</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-emerald-500/30 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 -mx-6 px-6 py-4 rounded-lg glow-emerald">
                  <p className="text-xl font-bold text-emerald-400">الإجمالي: 10 دقائق</p>
                  <p className="text-sm text-gray-300 mt-1">وفر 90 دقيقة!</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a
              href="#get-started"
              className="inline-flex items-center gap-2 px-10 py-5 text-base font-bold text-black bg-gradient-emerald rounded-full hover:scale-105 transition-all glow-emerald-intense"
              data-testid="comparison-cta"
            >
              ابدأ في توفير الوقت اليوم
              <ArrowLeft className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </LazySection>
  );
};

export default React.memo(ComparisonSection);