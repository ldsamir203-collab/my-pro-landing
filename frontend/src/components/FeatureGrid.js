import React from 'react';
import LazyImage from './LazyImage';
import LazySection from './LazySection';

const featureTools = [
  { id: 1, title: 'Custom Branding', description: 'White-label your workflows', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80' },
  { id: 2, title: 'Smart Templates', description: 'Pre-built automation templates', image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=400&q=80' },
  { id: 3, title: 'Real-time Collaboration', description: 'Work together seamlessly', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80' },
  { id: 4, title: 'Advanced Analytics', description: 'Deep insights & reporting', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80' },
  { id: 5, title: 'Instant Sharing', description: 'Share with one click', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80' },
  { id: 6, title: 'API Integration', description: 'Connect any tool', image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&q=80' },
];

const FeatureGrid = () => {
  return (
    <LazySection className="py-24 md:py-36 bg-gradient-to-b from-gray-950 to-black" data-testid="feature-grid">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col gap-16">
          <div className="text-center flex flex-col gap-6">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white">
              Everything you need to <span className="bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent">succeed</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
              Powerful features, intuitive design, limitless possibilities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featureTools.map((tool) => (
              <div
                key={tool.id}
                className="group rounded-2xl glass overflow-hidden hover:glass-emerald hover:glow-emerald transition-all duration-300"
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
                  <h3 className="text-xl font-bold text-white mb-2">{tool.title}</h3>
                  <p className="text-sm text-gray-400">{tool.description}</p>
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