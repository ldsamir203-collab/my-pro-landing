import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import LazyVideo from './LazyVideo';
import LazySection from './LazySection';

const showcaseItems = [
  {
    id: 1,
    title: 'إدارة المشاريع',
    company: 'TaskFlow',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-a-girl-working-on-her-laptop-4119-large.mp4',
    logo: 'https://via.placeholder.com/48/10B981/FFFFFF?text=TF',
  },
  {
    id: 2,
    title: 'أتمتة المبيعات',
    company: 'SalesPro',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-people-working-in-an-office-4894-large.mp4',
    logo: 'https://via.placeholder.com/48/14B8A6/FFFFFF?text=SP',
  },
  {
    id: 3,
    title: 'تحليل البيانات',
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
    <LazySection className="py-16 md:py-24 bg-dark" data-testid="video-showcase">
      <div className="flex flex-col gap-12">
        <div className="text-center flex flex-col gap-4 px-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            تم الإنشاء باستخدام Prosperix
          </h2>
          <p className="text-lg md:text-2xl text-gray-400">
            شاهد ما ينشئه الآخرون
          </p>
        </div>

        <div className="hidden md:block relative px-4">
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-dark-tertiary border border-emerald-500/30 glow-emerald flex items-center justify-center hover:bg-emerald-500/10 transition-all"
              aria-label="تمرير لليسار"
            >
              <ChevronLeft className="w-6 h-6 text-emerald-400" />
            </button>
          )}

          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-8 top-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-dark-tertiary border border-emerald-500/30 glow-emerald flex items-center justify-center hover:bg-emerald-500/10 transition-all"
              aria-label="تمرير لليمين"
            >
              <ChevronRight className="w-6 h-6 text-emerald-400" />
            </button>
          )}

          <div ref={scrollRef} onScroll={checkScrollButtons} className="flex gap-6 overflow-x-auto scrollbar-hide px-24">
            {showcaseItems.map((item) => (
              <div key={item.id} className="flex flex-col shrink-0 gap-4 w-[524px]">
                <div className="relative w-full aspect-video overflow-hidden bg-black group rounded-xl border border-emerald-500/20 glow-emerald">
                  <LazyVideo src={item.video} loop muted playsInline className="w-full h-full" alt={item.title} />
                  <button className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-14 h-14 rounded-full bg-gradient-emerald glow-emerald-intense flex items-center justify-center">
                      <Play className="w-6 h-6 text-black mr-1" fill="currentColor" />
                    </div>
                  </button>
                </div>

                <div className="flex items-center gap-3 px-1">
                  <div className="w-11 h-11 rounded-lg bg-dark-tertiary border border-emerald-500/30 overflow-hidden flex items-center justify-center">
                    <img src={item.logo} alt={`${item.company} logo`} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-white">{item.company}</span>
                    <span className="text-sm text-gray-400">{item.title}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex md:hidden flex-col gap-6 px-4">
          {showcaseItems.map((item) => (
            <div key={item.id} className="flex flex-col gap-3">
              <div className="relative w-full aspect-video overflow-hidden bg-black rounded-xl border border-emerald-500/20">
                <LazyVideo src={item.video} loop muted playsInline alt={item.title} />
              </div>
              <div className="flex items-center gap-3">
                <img src={item.logo} alt={`${item.company} logo`} className="w-8 h-8 rounded-lg" />
                <div>
                  <div className="font-bold text-sm text-white">{item.company}</div>
                  <div className="text-xs text-gray-400">{item.title}</div>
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