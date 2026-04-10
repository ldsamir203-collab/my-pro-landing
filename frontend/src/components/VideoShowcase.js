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
    logo: 'https://via.placeholder.com/48/10B981/FFFFFF?text=TF',
  },
  {
    id: 2,
    title: 'Sales Automation',
    company: 'SalesPro',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-people-working-in-an-office-4894-large.mp4',
    logo: 'https://via.placeholder.com/48/3B82F6/FFFFFF?text=SP',
  },
  {
    id: 3,
    title: 'Data Analytics',
    company: 'DataInsight',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-4904-large.mp4',
    logo: 'https://via.placeholder.com/48/10B981/FFFFFF?text=DI',
  },
];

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
                <div className="relative w-full aspect-video overflow-hidden bg-black group rounded-2xl glass-emerald">
                  <LazyVideo src={item.video} loop muted playsInline className="w-full h-full" alt={item.title} />
                  <button 
                    className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label={`Play ${item.title} video`}
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-emerald glow-emerald-intense flex items-center justify-center hover:scale-110 transition-transform">
                      <Play className="w-7 h-7 text-black ml-1" fill="currentColor" />
                    </div>
                  </button>
                </div>

                <div className="flex items-center gap-4 px-2">
                  <div className="w-12 h-12 rounded-xl glass flex items-center justify-center">
                    <img src={item.logo} alt={`${item.company} logo`} className="w-full h-full object-cover rounded-xl" />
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
              <div className="relative w-full aspect-video overflow-hidden bg-black rounded-xl glass-emerald">
                <LazyVideo src={item.video} loop muted playsInline alt={item.title} />
              </div>
              <div className="flex items-center gap-3">
                <img src={item.logo} alt={`${item.company} logo`} className="w-10 h-10 rounded-lg" />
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