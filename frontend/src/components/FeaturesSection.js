import React from 'react';
import LazyImage from './LazyImage';
import LazySection from './LazySection';

const features = [
  {
    id: 1,
    title: 'AI-Powered Automation',
    description: 'Prosperix runs intelligently in your workspace. It understands your workflows and automates repetitive tasks seamlessly.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
    testimonial: {
      quote: 'I didn\'t have to configure anything manually. Prosperix automated everything while I focused on strategy.',
      author: 'Alex Johnson',
      role: 'VP of Operations @TechFlow',
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
    reverse: false,
  },
  {
    id: 2,
    title: 'Smart Analytics Dashboard',
    description: 'Get real-time insights with our hyper-realistic analytics that present your data with natural visualizations and actionable metrics.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    reverse: true,
  },
  {
    id: 3,
    title: 'One-Click Integration',
    description: 'Connect with your favorite tools instantly. Launch our integration hub to sync your entire workflow across platforms.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80',
    reverse: false,
  },
];

const FeatureSection = ({ feature }) => {
  const { title, description, image, testimonial, reverse } = feature;

  return (
    <LazySection className="py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${
          reverse ? 'md:flex-row-reverse' : ''
        }`}>
          <div className={`flex flex-col gap-6 md:gap-9 ${
            reverse ? 'md:order-2' : 'md:order-1'
          }`}>
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight">
                {title}
              </h2>
              <p className="text-lg md:text-2xl text-gray-600 leading-relaxed">
                {description}
              </p>
            </div>

            {testimonial && (
              <blockquote className="border-l-4 border-blue-600 pl-6 py-3 flex flex-col gap-5">
                <p className="text-lg md:text-2xl text-gray-700 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-11 h-11 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div className="flex flex-col">
                    <span className="text-gray-900 font-medium">{testimonial.author}</span>
                    <span className="text-sm text-gray-500">{testimonial.role}</span>
                  </div>
                </div>
              </blockquote>
            )}
          </div>

          <div className={`relative ${
            reverse ? 'md:order-1' : 'md:order-2'
          }`}>
            <div className="w-full rounded-2xl overflow-hidden shadow-2xl">
              <LazyImage
                src={image}
                alt={title}
                className="w-full h-full object-cover"
                width={600}
                height={400}
              />
            </div>
          </div>
        </div>
      </div>
    </LazySection>
  );
};

const FeaturesSection = () => {
  return (
    <div className="flex flex-col">
      {features.map((feature) => (
        <FeatureSection key={feature.id} feature={feature} />
      ))}
    </div>
  );
};

export default React.memo(FeaturesSection);