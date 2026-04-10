import React, { useRef, useEffect, useState } from 'react';
import useLazyLoad from '../hooks/useLazyLoad';

const LazyVideo = ({ src, poster, alt = 'Video', className = '', autoPlay = false, loop = false, muted = true, playsInline = true, controls = false, onLoad, ...props }) => {
  const [ref, isVisible] = useLazyLoad({ threshold: 0.01, rootMargin: '200px' });
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (isVisible && videoRef.current && src && !loaded) {
      videoRef.current.src = src;
      videoRef.current.load();
      setLoaded(true);
    }
  }, [isVisible, src, loaded]);

  useEffect(() => {
    if (loaded && isVisible && videoRef.current && autoPlay && !playing) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setPlaying(true))
          .catch((err) => {
            console.warn('Video autoplay failed:', err);
            setPlaying(false);
          });
      }
    }
  }, [loaded, isVisible, autoPlay, playing]);

  const handleError = () => {
    console.error('Video failed to load:', src);
    setError(true);
  };
  
  const handleLoadedData = () => { 
    if (onLoad) onLoad(); 
  };

  return (
    <div ref={ref} className={`relative bg-black ${className}`}>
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
          preload="metadata"
          {...props}
        >
          {isVisible && src && (
            <source src={src} type="video/mp4" />
          )}
          Your browser does not support the video tag.
        </video>
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black flex items-center justify-center min-h-[300px]">
          <div className="text-center">
            <span className="text-gray-500 text-sm">Video unavailable</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default React.memo(LazyVideo);