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
    logo: 'https://via.placeholder.com/48/3B82F6/FFFFFF?text=TF',
  },
  {
    id: 2,
    title: 'Sales Automation',
    company: 'SalesPro',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-people-working-in-an-office-4894-large.mp4',
    logo: 'https://via.placeholder.com/48/10B981/FFFFFF?text=SP',
  },
  {
    id: 3,
    title: 'Data Analytics',
    company: 'DataInsight',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-4904-large.mp4',
    logo: 'https://via.placeholder.com/48/8B5CF6/FFFFFF?text=DI',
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

      scrollRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth',
      });

      setTimeout(checkScrollButtons, 300);
    }
  };

  return (
    <LazySection className="py-16 md:py-24 bg-white" data-testid="video-showcase">
      <div className="flex flex-col gap-12">
        <div className="text-center flex flex-col gap-4 px-4">
          <h2 className="text-3xl md:text-5xl font-semibold text-gray-900">
            Made with Prosperix
          </h2>
          <p className="text-lg md:text-2xl text-gray-600">
            See what people are creating
          </p>
        </div>

        {/* Desktop carousel */}
        <div className="hidden md:block relative px-4">
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all"
              aria-label="Scroll left"
              data-testid="carousel-left"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
          )}

          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white border border-gray-200 shadow-lg flex items-center justify-center hover:bg-gray-50 transition-all"
              aria-label="Scroll right"
              data-testid="carousel-right"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>
          )}

          <div
            ref={scrollRef}
            onScroll={checkScrollButtons}
            className="flex gap-6 overflow-x-auto scrollbar-hide px-24"
          >
            {showcaseItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col shrink-0 gap-4 w-[524px]"
                data-testid={`showcase-item-${item.id}`}
              >
                <div className="relative w-full aspect-video overflow-hidden bg-gray-100 group rounded-xl shadow-lg">
                  <LazyVideo
                    src={item.video}
                    poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 524 295'%3E%3Crect fill='%23f3f4f6' width='524' height='295'/%3E%3C/svg%3E"
                    loop
                    muted
                    playsInline
                    className="w-full h-full"
                    alt={item.title}
                  />
                  <button
                    className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label={`Play ${item.title} video`}
                  >
                    <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                      <Play className="w-6 h-6 text-black ml-1" fill="currentColor" />
                    </div>
                  </button>
                </div>

                <div className="flex items-center gap-3 px-1">
                  <div className="w-11 h-11 rounded-lg bg-gray-100 overflow-hidden flex items-center justify-center">
                    <img src={item.logo} alt={`${item.company} logo`} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900">{item.company}</span>
                    <span className="text-sm text-gray-500">{item.title}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile view */}
        <div className="flex md:hidden flex-col gap-6 px-4">
          {showcaseItems.map((item) => (
            <div key={item.id} className="flex flex-col gap-3">
              <div className="relative w-full aspect-video overflow-hidden bg-gray-100 rounded-xl shadow-md">
                <LazyVideo
                  src={item.video}
                  poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 524 295'%3E%3Crect fill='%23f3f4f6' width='524' height='295'/%3E%3C/svg%3E"
                  loop
                  muted
                  playsInline
                  alt={item.title}
                />
              </div>
              <div className="flex items-center gap-3">
                <img src={item.logo} alt={`${item.company} logo`} className="w-8 h-8 rounded-lg" />
                <div>
                  <div className="font-medium text-sm">{item.company}</div>
                  <div className="text-xs text-gray-500">{item.title}</div>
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