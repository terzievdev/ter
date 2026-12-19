import { useEffect, useState } from 'react';
import { Loader2, X } from 'lucide-react';

const YOUTUBE_EMBED =
  'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&rel=0&modestbranding=1';

export default function App() {
  const [videoOpen, setVideoOpen] = useState(false);
  const [iframeMounted, setIframeMounted] = useState(false);

  useEffect(() => {
    if (!videoOpen) return;

    const timer = window.setTimeout(() => setIframeMounted(true), 300);
    return () => window.clearTimeout(timer);
  }, [videoOpen]);

  const openVideo = () => {
    setIframeMounted(false);
    setVideoOpen(true);
  };

  const closeVideo = () => {
    setVideoOpen(false);
    setIframeMounted(false);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#f7f7f9]">
      <div className="apple-background" aria-hidden="true">
        <div className="apple-glow apple-glow-blue" />
        <div className="apple-glow apple-glow-rose" />
        <div className="apple-glow apple-glow-mint" />
      </div>

      <main className="relative z-10 flex min-h-screen items-center justify-center px-6 py-12">
        <div className="flex w-full max-w-md flex-col items-center">
          <div className="logo-halo mb-10 flex h-44 w-44 items-center justify-center rounded-[42px] p-2 sm:mb-12 sm:h-52 sm:w-52">
            <div className="logo-frame flex h-full w-full items-center justify-center overflow-hidden rounded-[34px]">
              <img
                src="/Gemini_Generated_Image_2869712bc10a05c3.jpeg"
                alt="Terziev"
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <button
            onClick={openVideo}
            className="crystal-button w-full max-w-[420px] cursor-pointer rounded-full px-4 py-6 text-[11px] font-bold sm:px-6 sm:py-7 sm:text-sm"
          >
            Portfolio
          </button>
        </div>
      </main>

      {videoOpen && (
        <div
          className="overlay-enter fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-8"
          onClick={closeVideo}
        >
          <div
            className="video-shell overlay-enter relative w-full max-w-4xl rounded-[30px] p-2.5 sm:p-3"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={closeVideo}
              aria-label="Close video"
              className="video-close absolute -top-4 -right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full"
            >
              <X className="h-4 w-4" strokeWidth={2.2} />
            </button>

            <div className="relative aspect-video w-full overflow-hidden rounded-[23px] bg-black">
              {iframeMounted ? (
                <iframe
                  src={YOUTUBE_EMBED}
                  title="Rick Astley - Never Gonna Give You Up"
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="h-8 w-8 animate-spin text-white/65" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
