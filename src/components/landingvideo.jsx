import { useState, useRef, useEffect, useCallback } from 'react';

const SHOWREEL_VIDEO_URL =
  'https://res.cloudinary.com/davei50h0/video/upload/v1796124751/Video-7886_fquwic.mp4';

const Video = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef(null);
  const [videoDimensions, setVideoDimensions] = useState({
    width: '90vw',
    height: 'auto',
  });

  const toggleExpand = () => {
    if (videoError) return;
    setIsExpanded((prev) => {
      const next = !prev;
      if (videoRef.current) {
        if (next) {
          videoRef.current.muted = false;
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.muted = true;
        }
      }
      return next;
    });
  };

  // Calculate video dimensions based on screen size and orientation
  const calculateVideoDimensions = useCallback(() => {
    if (!isExpanded || !videoRef.current) return;

    const { videoWidth, videoHeight } = videoRef.current;
    if (!videoWidth || !videoHeight) {
      setVideoDimensions({ width: '90vw', height: 'auto' });
      return;
    }

    const videoAspectRatio = videoWidth / videoHeight;
    const screenAspectRatio = window.innerWidth / window.innerHeight;

    if (screenAspectRatio > videoAspectRatio) {
      const height = '90vh';
      const width = `calc(${height} * ${videoAspectRatio})`;
      setVideoDimensions({ width, height });
    } else {
      const width = '90vw';
      const height = `calc(${width} / ${videoAspectRatio})`;
      setVideoDimensions({ width, height });
    }
  }, [isExpanded]);

  useEffect(() => {
    if (!isExpanded) return;

    calculateVideoDimensions();
    window.addEventListener('resize', calculateVideoDimensions);
    window.addEventListener('orientationchange', calculateVideoDimensions);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsExpanded(false);
        if (videoRef.current) {
          videoRef.current.muted = true;
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('resize', calculateVideoDimensions);
      window.removeEventListener('orientationchange', calculateVideoDimensions);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isExpanded, calculateVideoDimensions]);

  return (
    <>
      <div
        className={`${
          isExpanded
            ? 'fixed inset-0 w-full h-full m-auto z-50 bg-black/90 flex items-center justify-center'
            : 'absolute top-[80%] -translate-y-1/2 right-4 w-[180px] h-[100px]'
        } rounded-lg overflow-hidden transition-all duration-500 ease-in-out cursor-pointer group origin-bottom-right z-40`}
        onClick={toggleExpand}
      >
        {isExpanded && (
          <button
            type="button"
            aria-label="Close showreel"
            onClick={(e) => {
              e.stopPropagation();
              toggleExpand();
            }}
            className="absolute top-6 right-6 z-50 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center text-xl transition-colors"
          >
            ×
          </button>
        )}

        {!videoError ? (
          <video
            autoPlay
            muted
            loop={!isExpanded}
            playsInline
            ref={videoRef}
            onPlay={() => setHasPlayed(true)}
            onLoadedMetadata={calculateVideoDimensions}
            onError={() => setVideoError(true)}
            onClick={(e) => {
              if (isExpanded) e.stopPropagation();
            }}
            className={`w-full h-full object-cover ${
              isExpanded ? 'scale-100' : 'scale-100 hover:scale-110'
            } origin-bottom-right transition-transform duration-300`}
            controls={isExpanded}
            src={SHOWREEL_VIDEO_URL}
            style={
              isExpanded
                ? {
                    width: videoDimensions.width,
                    height: videoDimensions.height,
                  }
                : {}
            }
          >
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="w-full h-full bg-purple/90 flex items-center justify-center p-2 text-center">
            <span className="text-white font-spacebold text-xs tracking-wider">
              SHOWREEL UNAVAILABLE
            </span>
          </div>
        )}

        {/* Custom Poster Overlay - Only show before playback begins */}
        {!isExpanded && !hasPlayed && !videoError && (
          <div className="absolute inset-0 bg-purple flex items-center justify-center">
            <h2 className="text-white font-spacebold text-lg md:text-xl tracking-wider">
              WEB SHOWREEL
            </h2>
          </div>
        )}

        {/* Custom Controls Overlay - Only show when not expanded */}
        {!isExpanded && !videoError && (
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <button
              type="button"
              aria-label="Play showreel"
              className="text-white bg-purple/80 rounded-full p-2 md:p-3 transform hover:scale-110 transition-transform"
              onClick={(e) => {
                e.stopPropagation();
                toggleExpand();
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 md:h-5 md:w-5 lg:h-6 lg:w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Backdrop for expanded state */}
      {isExpanded && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={toggleExpand}
        />
      )}
    </>
  );
};

export default Video;
