import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { getYouTubeEmbedUrl } from '../utils/video';

const DemoVideoContext = createContext({
  openVideo: () => {},
  closeVideo: () => {},
});

export function useDemoVideo() {
  return useContext(DemoVideoContext);
}

export function DemoVideoTrigger({ video, projectName, className = 'u-link' }) {
  const { openVideo } = useDemoVideo();
  if (!video || !video.url) return null;

  const embedUrl = getYouTubeEmbedUrl(video.url);
  if (!embedUrl) {
    return (
      <a href={video.url} target="_blank" rel="noreferrer" className={className}>
        {video.label}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={`${className} video-trigger-btn`}
      onClick={(e) => {
        e.stopPropagation();
        openVideo({
          url: video.url,
          embedUrl,
          title: video.title || `${projectName || 'Product'} Demo`,
          projectName: projectName || 'Product Demo',
        });
      }}
    >
      {video.label}
    </button>
  );
}

export function DemoVideoProvider({ children }) {
  const [activeVideo, setActiveVideo] = useState(null);
  const closeBtnRef = useRef(null);
  const lastFocusedRef = useRef(null);

  const openVideo = useCallback((video) => {
    lastFocusedRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setActiveVideo(video);
  }, []);

  const closeVideo = useCallback(() => {
    setActiveVideo(null);
    const prev = lastFocusedRef.current;
    lastFocusedRef.current = null;
    if (prev && typeof prev.focus === 'function') {
      window.requestAnimationFrame(() => prev.focus());
    }
  }, []);

  useEffect(() => {
    if (!activeVideo) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeVideo();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeVideo, closeVideo]);

  return (
    <DemoVideoContext.Provider value={{ openVideo, closeVideo }}>
      {children}
      {activeVideo ? (
        <div
          className="video-modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeVideo();
          }}
        >
          <div
            className="video-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-video-title"
          >
            <div className="video-modal-head">
              <div className="video-modal-heading">
                <p className="video-modal-kicker">{activeVideo.projectName} · Product Demo</p>
                <h2 id="demo-video-title" className="video-modal-title">
                  {activeVideo.title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="video-modal-close"
                aria-label="Close demo video"
                onClick={closeVideo}
              >
                Close <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="video-modal-stage">
              <iframe
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <div className="video-modal-foot">
              <span className="video-modal-note">Playing right here on ONSInsights</span>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noreferrer"
                className="video-modal-ext"
              >
                Open on YouTube ↗
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </DemoVideoContext.Provider>
  );
}
