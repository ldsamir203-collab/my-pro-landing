import React from 'react';
import LazyImage from './LazyImage';
import LazySection from './LazySection';

const useCases = [
  {
    id: 1,
    title: 'Prosperix للمبيعات',
    description: 'أغلق الصفقات بشكل أسرع مع التواصل التلقائي والمتابعات الذكية',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80',
  },
  {
    id: 2,
    title: 'Prosperix للمنتجات',
    description: 'أطلق الميزات بشكل أسرع مع سير عمل مبسط واختبار تلقائي',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
  },
  {
    id: 3,
    title: 'Prosperix للدعم',
    description: 'قدم خدمة عملاء استثنائية مع مساعدة مدعومة بالذكاء الاصطناعي',
    image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=600&q=80',
  },
  {
    id: 4,
    title: 'Prosperix للتسويق',
    description: 'أنشئ حملات تحول مع الأتمتة المستندة إلى البيانات',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
  },
  {
    id: 5,
    title: 'Prosperix للعمليات',
    description: 'حسّن العمليات وقلل التكاليف مع الأتمتة الذكية',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
  },
  {
    id: 6,
    title: 'Prosperix للفرق',
    description: 'تعاون بسلاسة عبر الأقسام والمناطق الزمنية',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
  },
];

const UseCasesSection = () => {
  return (
    <LazySection className="py-20 md:py-32 bg-dark" data-testid="use-cases-section">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col gap-12">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Prosperix للجميع
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCases.map((useCase) => (
              <div
                key={useCase.id}
                className="flex flex-col gap-4 group cursor-pointer"
                data-testid={`use-case-${useCase.id}`}
              >
                <div className="rounded-xl overflow-hidden border border-emerald-500/20 hover:border-emerald-500/50 hover:glow-emerald transition-all duration-300">
                  <LazyImage
                    src={useCase.image}
                    alt={useCase.title}
                    className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                    width={600}
                    height={338}
                  />
                </div>
                <div className="flex flex-col gap-2 px-2">
                  <h3 className="text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">{useCase.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LazySection>
  );
};

export default React.memo(UseCasesSection);