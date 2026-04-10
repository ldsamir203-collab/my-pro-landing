import React from 'react';
import useLazyLoad from '../hooks/useLazyLoad';

const LazySection = ({ children, className = '', ...props }) => {
  const [ref, isVisible] = useLazyLoad({ threshold: 0.05, rootMargin: '100px' });

  return (
    <section ref={ref} className={`transition-opacity duration-500 ${isVisible ? 'opacity-100 animate-fade-in' : 'opacity-0'} ${className}`} {...props}>
      {isVisible ? children : <div className="min-h-[200px]" />}
    </section>
  );
};

export default React.memo(LazySection);