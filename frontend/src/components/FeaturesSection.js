import React from 'react';
import LazyImage from './LazyImage';
import LazySection from './LazySection';

const features = [
  {
    id: 1,
    title: 'الأتمتة المدعومة بالذكاء الاصطناعي',
    description: 'يعمل Prosperix بذكاء في مساحة عملك. يفهم سير عملك ويؤتم المهام المتكررة بسلاسة.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
    testimonial: {
      quote: 'لم أضطر للتكوين اليدوي. Prosperix أتمت كل شيء بينما ركزت على الاستراتيجية.',
      author: 'أحمد العلي',
      role: 'نائب رئيس العمليات @TechFlow',
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
    reverse: false,
  },
  {
    id: 2,
    title: 'لوحة تحليلات ذكية',
    description: 'احصل على رؤى فورية مع لوحة التحليلات الخاصة بنا التي تقدم بياناتك بتصورات طبيعية ومقاييس قابلة للتنفيذ.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    reverse: true,
  },
  {
    id: 3,
    title: 'التكامل بنقرة واحدة',
    description: 'اتصل بأدواتك المفضلة على الفور. قم بتشغيل مركز التكامل لدينا لمزامنة سير عملك بالكامل عبر المنصات.',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80',
    reverse: false,
  },
];

const FeatureSection = ({ feature }) => {
  const { title, description, image, testimonial, reverse } = feature;

  return (
    <LazySection className="py-16 md:py-20 bg-dark">
      <div className="max-w-6xl mx-auto px-6">
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${
          reverse ? 'md:flex-row-reverse' : ''
        }`}>
          <div className={`flex flex-col gap-6 md:gap-9 ${
            reverse ? 'md:order-2' : 'md:order-1'
          }`}>
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                {title}
              </h2>
              <p className="text-lg md:text-2xl text-gray-400 leading-relaxed">
                {description}
              </p>
            </div>

            {testimonial && (
              <blockquote className="border-r-4 border-emerald-500 pr-6 py-3 flex flex-col gap-5 bg-dark-tertiary/50 rounded-lg p-6">
                <p className="text-lg md:text-2xl text-gray-300 leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    className="w-11 h-11 rounded-full object-cover border-2 border-emerald-500/30"
                    loading="lazy"
                  />
                  <div className="flex flex-col">
                    <span className="text-white font-bold">{testimonial.author}</span>
                    <span className="text-sm text-gray-400">{testimonial.role}</span>
                  </div>
                </div>
              </blockquote>
            )}
          </div>

          <div className={`relative ${
            reverse ? 'md:order-1' : 'md:order-2'
          }`}>
            <div className="w-full rounded-2xl overflow-hidden border border-emerald-500/20 glow-emerald">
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