import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import LazyVideo from './LazyVideo';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-white" data-testid="hero-section">
      <div className="max-w-6xl mx-auto px-4 md:px-6 pt-20 md:pt-32 pb-16 md:pb-24 text-center flex flex-col gap-12 md:gap-20">
        {/* Badge */}
        <div className="flex flex-col gap-6 md:gap-8 items-center">
          <a
            href="#new-feature"
            className="inline-flex items-center w-max gap-2 px-2 py-2 text-sm leading-5 bg-blue-50 rounded-full transition-colors hover:bg-blue-100"
            data-testid="hero-badge"
            aria-label="Learn about new agentic features"
          >
            <span className="px-2 py-0.5 text-xs leading-4 font-medium text-white bg-blue-600 rounded-full">
              NEW
            </span>
            <span className="text-gray-700">Introducing Agentic Automation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 tracking-tight leading-tight max-w-4xl">
            Transform anything into{' '}
            <span className="text-blue-600">powerful workflows</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Prosperix takes your ideas and turns them into automated workflows with AI
          </p>

          {/* CTA Button */}
          <div className="flex flex-col items-center gap-4">
            <a
              href="#get-started"
              className="inline-flex px-8 py-4 text-base font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              data-testid="hero-cta"
              aria-label="Start using Prosperix for free"
            >
              Try for free
            </a>
            <p className="text-sm text-gray-500">No credit card required • 14-day trial</p>
          </div>
        </div>

        {/* Hero Video */}
        <div className="flex flex-col gap-8 items-center">
          <div className="w-full max-w-5xl">
            <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl bg-gray-100 border border-gray-200">
              <div className="aspect-video relative">
                <LazyVideo
                  src="https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-4904-large.mp4"
                  poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 675'%3E%3Crect fill='%23f3f4f6' width='1200' height='675'/%3E%3C/svg%3E"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full"
                  alt="Prosperix product demo"
                />
              </div>

              {/* Video Controls Overlay */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 inline-flex items-center gap-3 bg-black/70 backdrop-blur-sm rounded-xl px-6 py-3 shadow-lg">
                <span className="text-sm text-white">Product Demo</span>
                <div className="w-px h-5 bg-white/30"></div>
                <button
                  className="text-white hover:text-blue-400 transition-colors"
                  aria-label="Play demo video"
                  data-testid="video-play-button"
                >
                  <Play className="w-4 h-4" fill="currentColor" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(HeroSection);