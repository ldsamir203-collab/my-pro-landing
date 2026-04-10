import React, { useRef, useEffect, useState } from 'react';
import useLazyLoad from '../hooks/useLazyLoad';

const LazyImage = ({ src, alt, className = '', width, height, onLoad, ...props }) => {
  const [ref, isVisible] = useLazyLoad({ threshold: 0.01, rootMargin: '200px' });
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    if (isVisible && imgRef.current && !loaded && !error) {
      const img = imgRef.current;
      if (img.complete) {
        setLoaded(true);
        if (onLoad) onLoad();
      }
    }
  }, [isVisible, loaded, error, onLoad]);

  const handleLoad = () => {
    setLoaded(true);
    if (onLoad) onLoad();
  };

  const handleError = () => {
    setError(true);
  };

  return (
    <div ref={ref} className={`relative ${className}`}>
      {!error ? (
        <img
          ref={imgRef}
          src={isVisible ? src : undefined}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={`transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          {...props}
        />
      ) : (
        <div className="w-full h-full bg-gray-200 flex items-center justify-center" style={{ aspectRatio: width && height ? `${width}/${height}` : undefined }}>
          <span className="text-gray-400 text-sm">{alt || 'Image'}</span>
        </div>
      )}
      {!loaded && !error && <div className="absolute inset-0 bg-gray-200 skeleton" />}
    </div>
  );
};

export default React.memo(LazyImage);