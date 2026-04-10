import React, { useRef, useEffect, useState } from 'react';
import useLazyLoad from '../hooks/useLazyLoad';

const LazyVideo = ({ src, poster, alt = 'Video', className = '', autoPlay = false, loop = false, muted = true, playsInline = true, controls = false, onLoad, ...props }) => {
  const [ref, isVisible] = useLazyLoad({ threshold: 0.1, rootMargin: '100px' });
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (isVisible && videoRef.current && !loaded) {
      if (src && !videoRef.current.src) {
        videoRef.current.src = src;
        videoRef.current.load();
        setLoaded(true);
      }
    }
  }, [isVisible, loaded, src]);

  useEffect(() => {
    if (isVisible && videoRef.current && autoPlay && loaded) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => console.warn('Video autoplay failed:', err));
      }
    }
  }, [isVisible, autoPlay, loaded]);

  const handleError = () => setError(true);
  const handleLoadedData = () => { if (onLoad) onLoad(); };

  return (
    <div ref={ref} className={`relative ${className}`}>
      {!error ? (
        <video
          ref={videoRef}
          className="w-full h-full object-cover"
          poster={poster}
          loop={loop}
          muted={muted}
          playsInline={playsInline}
          controls={controls}
          onError={handleError}
          onLoadedData={handleLoadedData}
          preload="none"
          {...props}
        >
          Your browser does not support the video tag.
        </video>
      ) : (
        <div className="w-full h-full bg-gray-200 flex items-center justify-center">
          <span className="text-gray-400">{alt}</span>
        </div>
      )}
    </div>
  );
};

export default React.memo(LazyVideo);