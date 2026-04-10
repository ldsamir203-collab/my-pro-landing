import React from 'react';
import LazyImage from './LazyImage';
import LazySection from './LazySection';

const features = [
  {
    id: 1,
    title: 'AI-Powered Automation',
    description: 'Prosperix works intelligently in your workspace. It understands your workflows and automates repetitive tasks seamlessly, giving you more time to focus on what matters.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
    imageAlt: 'Prosperix AI-Powered Automation Dashboard showing intelligent workflow management',
    testimonial: {
      quote: 'I didn\'t have to configure anything manually. Prosperix automated everything while I focused on strategy. It\'s been a game-changer for our team.',
      author: 'Sarah Chen',
      role: 'VP of Operations @TechFlow',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
    reverse: false,
  },
  {
    id: 2,
    title: 'Smart Analytics Dashboard',
    description: 'Get real-time insights with our intelligent analytics dashboard that presents your data with natural visualizations and actionable metrics. Make data-driven decisions faster.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    imageAlt: 'Prosperix Smart Analytics Dashboard with real-time data visualization and metrics',
    reverse: true,
  },
  {
    id: 3,
    title: 'One-Click Integration',
    description: 'Connect with your favorite tools instantly. Launch our integration hub to sync your entire workflow across platforms. Over 100+ integrations available.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80',
    imageAlt: 'Prosperix Integration Hub showing seamless connections with popular business tools',
    reverse: false,
  },
];

const FeatureSection = ({ feature }) => {
  const { title, description, image, imageAlt, testimonial, reverse } = feature;

  return (
    <LazySection className="py-20 md:py-28 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center ${
          reverse ? 'md:flex-row-reverse' : ''
        }`}>
          <div className={`flex flex-col gap-8 ${
            reverse ? 'md:order-2' : 'md:order-1'
          }`}>
            <div className="flex flex-col gap-6">
              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
                {title}
              </h2>
              <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
                {description}
              </p>
            </div>

            {testimonial && (
              <blockquote className="border-l-4 border-emerald-500 pl-6 py-4 flex flex-col gap-5 glass-emerald rounded-xl p-8">
                <p className="text-lg md:text-xl text-gray-200 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={`${testimonial.author} - ${testimonial.role} testimonial photo`}
                    className="w-14 h-14 rounded-full object-cover border-2 border-emerald-500/50 glow-emerald"
                    loading="lazy"
                    width="56"
                    height="56"
                  />
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-lg">{testimonial.author}</span>
                    <span className="text-sm text-gray-400">{testimonial.role}</span>
                  </div>
                </div>
              </blockquote>
            )}
          </div>

          <div className={`relative ${
            reverse ? 'md:order-1' : 'md:order-2'
          }`}>
            <div className="w-full rounded-2xl overflow-hidden glass-emerald glow-emerald">
              <LazyImage
                src={image}
                alt={imageAlt}
                className="w-full h-full object-cover"
                width={800}
                height={600}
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