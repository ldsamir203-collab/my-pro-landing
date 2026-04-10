import React, { Suspense, lazy } from 'react';
import '@/App.css';

// Import critical above-the-fold components directly
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import LogoMarquee from './components/LogoMarquee';

// Lazy load below-the-fold components for code splitting
const VideoShowcase = lazy(() => import('./components/VideoShowcase'));
const FeaturesSection = lazy(() => import('./components/FeaturesSection'));
const ComparisonSection = lazy(() => import('./components/ComparisonSection'));
const FeatureGrid = lazy(() => import('./components/FeatureGrid'));
const UseCasesSection = lazy(() => import('./components/UseCasesSection'));
const CTASection = lazy(() => import('./components/CTASection'));
const Footer = lazy(() => import('./components/Footer'));

// Loading fallback component
const SectionLoader = () => (
  <div className="w-full py-20 flex items-center justify-center">
    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <div className="App bg-black">
      {/* Fixed Header */}
      <Header />
      
      {/* Critical content - loaded immediately */}
      <HeroSection />
      <LogoMarquee />
      
      {/* Below-the-fold content - lazy loaded */}
      <Suspense fallback={<SectionLoader />}>
        <VideoShowcase />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <FeaturesSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <ComparisonSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <FeatureGrid />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <UseCasesSection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <CTASection />
      </Suspense>
      
      <Suspense fallback={<SectionLoader />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default App;
