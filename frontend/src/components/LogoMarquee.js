import React, { useRef } from 'react';
import LazyImage from './LazyImage';

const companies = [
  { name: 'TechVenture', logo: 'https://via.placeholder.com/160x60/10B981/FFFFFF?text=TechVenture' },
  { name: 'DataStream', logo: 'https://via.placeholder.com/160x60/3B82F6/FFFFFF?text=DataStream' },
  { name: 'CloudNine', logo: 'https://via.placeholder.com/160x60/10B981/FFFFFF?text=CloudNine' },
  { name: 'AICore', logo: 'https://via.placeholder.com/160x60/3B82F6/FFFFFF?text=AICore' },
  { name: 'NextGen', logo: 'https://via.placeholder.com/160x60/10B981/FFFFFF?text=NextGen' },
  { name: 'InnoLabs', logo: 'https://via.placeholder.com/160x60/3B82F6/FFFFFF?text=InnoLabs' },
  { name: 'FlowTech', logo: 'https://via.placeholder.com/160x60/10B981/FFFFFF?text=FlowTech' },
  { name: 'AutoSync', logo: 'https://via.placeholder.com/160x60/3B82F6/FFFFFF?text=AutoSync' },
];

const LogoMarquee = () => {
  return (
    <section className="py-20 md:py-28 px-4 overflow-hidden bg-black border-y border-white/5" data-testid="logo-marquee">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Trusted by industry leaders
        </h2>
        <p className="text-lg text-gray-400">Join thousands of companies transforming their workflows</p>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10"></div>

        <div className="flex overflow-hidden">
          <div className="flex animate-marquee gap-8">
            {[...companies, ...companies].map((company, index) => (
              <div
                key={`${company.name}-${index}`}
                className="inline-flex items-center justify-center w-56 h-32 rounded-2xl glass shrink-0 hover:glass-emerald hover:glow-emerald transition-all duration-300"
                data-testid={`logo-card-${index}`}
              >
                <LazyImage
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="w-auto h-12 max-w-40 object-contain opacity-70 hover:opacity-100 transition-opacity"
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