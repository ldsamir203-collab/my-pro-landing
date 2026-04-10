import React from 'react';
import LazyImage from './LazyImage';
import LazySection from './LazySection';

const featureTools = [
  { id: 1, title: 'العلامة التجارية المخصصة', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80' },
  { id: 2, title: 'قوالب ذكية', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&q=80' },
  { id: 3, title: 'التعاون الفوري', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80' },
  { id: 4, title: 'تحليلات متقدمة', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80' },
  { id: 5, title: 'المشاركة الفورية', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80' },
  { id: 6, title: 'تكامل API', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80' },
];

const FeatureGrid = () => {
  return (
    <LazySection className="py-20 md:py-32 bg-dark-secondary" data-testid="feature-grid">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col gap-12">
          <div className="text-center flex flex-col gap-4">
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              كل ما تحتاجه للنجاح
            </h2>
            <p className="text-lg md:text-2xl text-gray-400">
              ميزات قوية، تصميم بديهي، إمكانيات لا حدود لها
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featureTools.map((tool) => (
              <div
                key={tool.id}
                className="group rounded-xl border border-emerald-500/20 overflow-hidden bg-dark-tertiary hover:border-emerald-500/50 hover:glow-emerald transition-all duration-300"
                data-testid={`feature-tool-${tool.id}`}
              >
                <div className="aspect-video overflow-hidden bg-black">
                  <LazyImage
                    src={tool.image}
                    alt={tool.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    width={400}
                    height={225}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white">{tool.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LazySection>
  );
};

export default React.memo(FeatureGrid);