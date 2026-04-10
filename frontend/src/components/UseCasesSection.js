import React from 'react';
import LazyImage from './LazyImage';
import LazySection from './LazySection';

const useCases = [
  {
    id: 1,
    title: 'Prosperix for Sales',
    description: 'Close deals faster with automated outreach and intelligent follow-ups',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&q=80',
  },
  {
    id: 2,
    title: 'Prosperix for Product',
    description: 'Ship features faster with streamlined workflows and automated testing',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&q=80',
  },
  {
    id: 3,
    title: 'Prosperix for Support',
    description: 'Deliver exceptional customer service with AI-powered assistance',
    image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=600&q=80',
  },
  {
    id: 4,
    title: 'Prosperix for Marketing',
    description: 'Create campaigns that convert with data-driven automation',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
  },
  {
    id: 5,
    title: 'Prosperix for Operations',
    description: 'Optimize processes and reduce costs with intelligent automation',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
  },
  {
    id: 6,
    title: 'Prosperix for Teams',
    description: 'Collaborate seamlessly across departments and time zones',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80',
  },
];

const UseCasesSection = () => {
  return (
    <LazySection className="py-20 md:py-32 bg-gray-50" data-testid="use-cases-section">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col gap-12">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-semibold text-gray-900">
              Prosperix is for everyone
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {useCases.map((useCase) => (
              <div
                key={useCase.id}
                className="flex flex-col gap-4 group cursor-pointer"
                data-testid={`use-case-${useCase.id}`}
              >
                <div className="rounded-xl overflow-hidden shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                  <LazyImage
                    src={useCase.image}
                    alt={useCase.title}
                    className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
                    width={600}
                    height={338}
                  />
                </div>
                <div className="flex flex-col gap-2 px-2">
                  <h3 className="text-2xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{useCase.description}</p>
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