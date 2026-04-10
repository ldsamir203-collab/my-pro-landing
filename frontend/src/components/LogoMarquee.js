import React from 'react';

const companies = [
  { name: 'TechVenture', color: '#10B981', initials: 'TV' },
  { name: 'DataStream', color: '#3B82F6', initials: 'DS' },
  { name: 'CloudNine', color: '#10B981', initials: 'CN' },
  { name: 'AICore', color: '#3B82F6', initials: 'AI' },
  { name: 'NextGen', color: '#10B981', initials: 'NG' },
  { name: 'InnoLabs', color: '#3B82F6', initials: 'IL' },
  { name: 'FlowTech', color: '#10B981', initials: 'FT' },
  { name: 'AutoSync', color: '#3B82F6', initials: 'AS' },
];

const CompanyLogoCard = ({ name, color, initials }) => (
  <div className="inline-flex items-center justify-center w-56 h-32 rounded-2xl glass shrink-0 hover:glass-emerald hover:glow-emerald transition-all duration-300 group">
    <div className="flex flex-col items-center gap-3">
      <svg viewBox="0 0 80 80" className="w-16 h-16" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={`${name} company logo`}>
        <title>{name} Logo</title>
        <defs>
          <linearGradient id={`logo-grad-${initials}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: color, stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: color === '#10B981' ? '#14B8A6' : '#2563EB', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <rect width="80" height="80" rx="16" fill={`url(#logo-grad-${initials})`} opacity="0.2" />
        <rect x="8" y="8" width="64" height="64" rx="12" fill={`url(#logo-grad-${initials})`} />
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="white"
          fontSize="24"
          fontWeight="bold"
          fontFamily="Inter, sans-serif"
        >
          {initials}
        </text>
      </svg>
      <span className="text-gray-400 group-hover:text-emerald-400 transition-colors font-semibold">{name}</span>
    </div>
  </div>
);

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
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" aria-hidden="true"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" aria-hidden="true"></div>

        <div className="flex overflow-hidden">
          <div className="flex animate-marquee gap-8">
            {[...companies, ...companies].map((company, index) => (
              <CompanyLogoCard
                key={`${company.name}-${index}`}
                name={company.name}
                color={company.color}
                initials={company.initials}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(LogoMarquee);