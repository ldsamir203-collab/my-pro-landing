import React, { useRef } from 'react';
import LazyImage from './LazyImage';

// Sample company logos (you'll replace with Prosperix partners)
const companies = [
  { name: 'TechCorp', logo: 'https://via.placeholder.com/160x60/4B5563/FFFFFF?text=TechCorp' },
  { name: 'InnovateLabs', logo: 'https://via.placeholder.com/160x60/4B5563/FFFFFF?text=InnovateLabs' },
  { name: 'DataFlow', logo: 'https://via.placeholder.com/160x60/4B5563/FFFFFF?text=DataFlow' },
  { name: 'CloudSync', logo: 'https://via.placeholder.com/160x60/4B5563/FFFFFF?text=CloudSync' },
  { name: 'AIVentures', logo: 'https://via.placeholder.com/160x60/4B5563/FFFFFF?text=AIVentures' },
  { name: 'SecureNet', logo: 'https://via.placeholder.com/160x60/4B5563/FFFFFF?text=SecureNet' },
  { name: 'FastScale', logo: 'https://via.placeholder.com/160x60/4B5563/FFFFFF?text=FastScale' },
  { name: 'DevTools', logo: 'https://via.placeholder.com/160x60/4B5563/FFFFFF?text=DevTools' },
];

const LogoMarquee = () => {
  return (
    <section className="py-16 md:py-20 px-4 overflow-hidden bg-gray-50" data-testid="logo-marquee">
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-4xl font-semibold text-gray-900">
          Trusted by teams at
        </h2>
      </div>

      <div className="relative">
        {/* Gradient masks for smooth fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-gray-50 to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-gray-50 to-transparent z-10"></div>

        {/* Scrolling logos */}
        <div className="flex overflow-hidden">
          <div className="flex animate-marquee gap-8">
            {/* Duplicate array for seamless loop */}
            {[...companies, ...companies].map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="inline-flex items-center justify-center w-52 h-28 rounded-xl border border-gray-200 bg-white shrink-0 hover:shadow-md transition-shadow"
                data-testid={`logo-card-${index}`}
              >
                <LazyImage
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="w-auto h-12 max-w-40 object-contain grayscale hover:grayscale-0 transition-all"
                  width={160}
                  height={48}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(LogoMarquee);