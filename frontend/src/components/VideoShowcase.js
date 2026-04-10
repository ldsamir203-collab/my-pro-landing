import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import LazyVideo from './LazyVideo';
import LazySection from './LazySection';

const showcaseItems = [
  {
    id: 1,
    title: 'Project Management',
    company: 'TaskFlow',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-a-girl-working-on-her-laptop-4119-large.mp4',
    poster: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80',
    logoColor: '#10B981',
    logoInitials: 'TF',
  },
  {
    id: 2,
    title: 'Sales Automation',
    company: 'SalesPro',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-people-working-in-an-office-4894-large.mp4',
    poster: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80',
    logoColor: '#3B82F6',
    logoInitials: 'SP',
  },
  {
    id: 3,
    title: 'Data Analytics',
    company: 'DataInsight',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-4904-large.mp4',
    poster: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    logoColor: '#10B981',
    logoInitials: 'DI',
  },
];

const CompanyLogo = ({ initials, color }) => (
  <svg viewBox="0 0 48 48" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id={`grad-${initials}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: color, stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: color === '#10B981' ? '#14B8A6' : '#2563EB', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="12" fill={`url(#grad-${initials})`} />
    <text
      x="50%"
      y="50%"
      dominantBaseline="middle"
      textAnchor="middle"
      fill="white"
      fontSize="18"
      fontWeight="bold"
      fontFamily="Inter, sans-serif"
    >
      {initials}
    </text>
  </svg>
);

const VideoShowcase = () => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollButtons = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 550;
      const newScrollLeft = direction === 'left'
        ? scrollRef.current.scrollLeft - scrollAmount
        : scrollRef.current.scrollLeft + scrollAmount;

      scrollRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
      setTimeout(checkScrollButtons, 300);
    }
  };

  return (
    <LazySection className="py-20 md:py-28 bg-black border-y border-white/5" data-testid="video-showcase">
      <div className="flex flex-col gap-16">
        <div className="text-center flex flex-col gap-6 px-4">
          <h2 className="text-4xl md:text-6xl font-black text-white">
            Built with Prosperix
          </h2>
          <p className="text-xl md:text-2xl text-gray-400">
            See what industry leaders are creating
          </p>
        </div>

        <div className="hidden md:block relative px-4">
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-8 top-1/2 -translate-y-1/2 z-10 w-14 h-14 rounded-full glass-emerald glow-emerald flex items-center justify-center hover:scale-110 transition-all"
              aria-label="Scroll left"
              data-testid="scroll-left-btn"
            >
              <ChevronLeft className="w-6 h-6 text-emerald-400" />
            </button>
          )}

          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-8 top-1/2 -translate-y-1/2 z-10 w-14 h-14 rounded-full glass-emerald glow-emerald flex items-center justify-center hover:scale-110 transition-all"
              aria-label="Scroll right"
              data-testid="scroll-right-btn"
            >
              <ChevronRight className="w-6 h-6 text-emerald-400" />
            </button>
          )}

          <div ref={scrollRef} onScroll={checkScrollButtons} className="flex gap-8 overflow-x-auto scrollbar-hide px-24">
            {showcaseItems.map((item) => (
              <div key={item.id} className="flex flex-col shrink-0 gap-5 w-[540px]">
                <div className="relative w-full aspect-video overflow-hidden bg-black group rounded-2xl glass-emerald border border-emerald-500/20">
                  <LazyVideo 
                    src={item.video}
                    poster={item.poster}
                    loop 
                    muted 
                    playsInline
                    autoPlay
                    className="w-full h-full" 
                    alt={item.title}
                  />
                  <button 
                    className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label={`Play ${item.title} video`}
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-emerald glow-emerald-intense flex items-center justify-center hover:scale-110 transition-transform">
                      <Play className="w-7 h-7 text-black ml-1" fill="currentColor" />
                    </div>
                  </button>
                </div>

                <div className="flex items-center gap-4 px-2">
                  <div className="w-12 h-12 rounded-xl glass-emerald glow-emerald p-1.5 flex items-center justify-center shrink-0">
                    <CompanyLogo initials={item.logoInitials} color={item.logoColor} />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-lg text-white">{item.company}</span>
                    <span className="text-sm text-gray-400">{item.title}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex md:hidden flex-col gap-6 px-4">
          {showcaseItems.map((item) => (
            <div key={item.id} className="flex flex-col gap-4">
              <div className="relative w-full aspect-video overflow-hidden bg-black rounded-xl glass-emerald border border-emerald-500/20">
                <LazyVideo 
                  src={item.video}
                  poster={item.poster}
                  loop 
                  muted 
                  playsInline
                  autoPlay
                  alt={item.title}
                />
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg glass-emerald p-1 shrink-0">
                  <CompanyLogo initials={item.logoInitials} color={item.logoColor} />
                </div>
                <div>
                  <div className="font-bold text-white">{item.company}</div>
                  <div className="text-sm text-gray-400">{item.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LazySection>
  );
};

export default React.memo(VideoShowcase);