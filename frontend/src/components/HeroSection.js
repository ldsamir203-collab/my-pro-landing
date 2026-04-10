import React from 'react';
import { ArrowRight, Sparkles, Play } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-black pt-32" data-testid="hero-section" role="main">
      {/* Animated background gradients */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" aria-hidden="true"></div>
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-3xl animate-pulse" aria-hidden="true"></div>
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}} aria-hidden="true"></div>
      <div className="absolute bottom-0 left-1/2 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}} aria-hidden="true"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-32 text-center flex flex-col gap-16 md:gap-24 relative z-10">
        {/* Hero Content */}
        <div className="flex flex-col gap-8 md:gap-10 items-center">
          {/* Badge */}
          <a
            href="#new-feature"
            className="group inline-flex items-center w-max gap-3 px-4 py-3 glass-emerald rounded-full transition-all hover:glow-emerald cursor-pointer"
            data-testid="hero-badge"
            aria-label="Learn about our new Agentic Automation feature"
          >
            <Sparkles className="w-5 h-5 text-emerald-400" aria-hidden="true" />
            <span className="px-3 py-1 text-xs font-bold text-black bg-gradient-emerald rounded-full">
              NEW
            </span>
            <span className="text-emerald-100 font-semibold">Introducing Agentic Automation</span>
            <ArrowRight className="w-5 h-5 text-emerald-400 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </a>

          {/* Main Headline - ONLY H1 on page */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.1] max-w-6xl">
            Share anything as{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-emerald-400 via-blue-400 to-emerald-500 bg-clip-text text-transparent text-glow-emerald">
                powerful
              </span>
            </span>
            {' '}AI-driven video messages
          </h1>

          {/* Sub-headline */}
          <p className="text-xl md:text-3xl text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium">
            The AI engine that transforms your ideas into professional, shareable video messages in seconds.
          </p>

          {/* Product Hunt Badge */}
          <a
            href="https://www.producthunt.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-6 py-3 glass rounded-full transition-all hover:glass-emerald cursor-pointer"
            aria-label="Featured on Product Hunt"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.604 9.128h-3.457V12h3.457c.792 0 1.435-.643 1.435-1.436s-.643-1.436-1.435-1.436zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm1.604 13.457h-3.457v3.314H7.99V7.229h5.614c2.023 0 3.664 1.641 3.664 3.664s-1.641 3.564-3.664 3.564z"/>
              </svg>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-xs text-emerald-400 font-bold uppercase tracking-wide">Featured on</span>
              <span className="text-white font-bold">Product Hunt</span>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform opacity-70" aria-hidden="true" />
          </a>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-5 mt-6">
            <a
              href="#get-started"
              className="group relative inline-flex items-center gap-3 px-10 py-5 text-xl font-bold text-white bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full transition-all hover:scale-105 glow-emerald-intense overflow-hidden"
              data-testid="hero-cta-primary"
              aria-label="Try Velo for free"
            >
              <span className="relative z-10">Try for free</span>
              <ArrowRight className="w-6 h-6 relative z-10 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true"></div>
            </a>
            
            <a
              href="#demo"
              className="group inline-flex items-center gap-3 px-10 py-5 text-xl font-bold text-white glass rounded-full transition-all hover:glass-emerald"
              data-testid="hero-cta-secondary"
              aria-label="Watch product demo video"
            >
              <Play className="w-5 h-5" aria-hidden="true" />
              <span>Watch Demo</span>
            </a>
          </div>
          
          <p className="text-sm text-gray-400 font-medium mt-2">
            No credit card required • 14-day free trial • Cancel anytime
          </p>
        </div>

        {/* Hero Video with Glassmorphism */}
        <div className="flex flex-col gap-8 items-center">
          <div className="w-full max-w-6xl">
            <div className="relative w-full rounded-3xl overflow-hidden glass-emerald p-2 border border-emerald-500/20">
              <div className="aspect-video relative bg-black rounded-2xl overflow-hidden">
                {/* Hero video - NO LAZY LOADING for LCP */}
                <video
                  src="https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-4904-large.mp4"
                  poster="https://images.unsplash.com/photo-1551434678-e076c223a692?w=1200&h=675&q=75&fm=webp&fit=crop&auto=compress"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-full object-cover"
                  aria-label="Velo product demonstration showing AI-powered video message automation in action"
                >
                  <source src="https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-4904-large.mp4" type="video/mp4" />
                </video>
                
                {/* Video overlay with glassmorphism */}
                <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                  <div className="absolute top-4 left-4 glass px-4 py-2 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                      <span className="text-xs text-white font-semibold">LIVE DEMO</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Glow effect around video */}
              <div className="absolute inset-0 rounded-3xl glow-emerald pointer-events-none" aria-hidden="true"></div>
            </div>
            
            {/* Stats below video */}
            <div className="grid grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto" role="list" aria-label="Key performance metrics">
              <div className="text-center" role="listitem">
                <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent mb-2" aria-label="10 times faster">
                  10x
                </div>
                <div className="text-sm md:text-base text-gray-300 font-medium">Faster Workflows</div>
              </div>
              <div className="text-center" role="listitem">
                <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent mb-2" aria-label="90 percent">
                  90%
                </div>
                <div className="text-sm md:text-base text-gray-300 font-medium">Time Saved</div>
              </div>
              <div className="text-center" role="listitem">
                <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent mb-2" aria-label="24/7 availability">
                  24/7
                </div>
                <div className="text-sm md:text-base text-gray-300 font-medium">AI Automation</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(HeroSection);