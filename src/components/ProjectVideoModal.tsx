import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface ProjectVideoModalProps {
  project: Project | null;
  onClose: () => void;
}

const getYouTubeVideoId = (url: string) => {
  try {
    const parsedUrl = new URL(url);
    const host = parsedUrl.hostname.replace('www.', '');

    if (host === 'youtu.be') return parsedUrl.pathname.split('/')[1] || null;
    if (!host.endsWith('youtube.com')) return null;

    if (parsedUrl.pathname === '/watch') return parsedUrl.searchParams.get('v');

    const [, type, id] = parsedUrl.pathname.split('/');
    return ['embed', 'shorts', 'live'].includes(type) ? id || null : null;
  } catch {
    return null;
  }
};

export const ProjectVideoModal: React.FC<ProjectVideoModalProps> = ({ project, onClose }) => {
  const videoId = project?.videoUrl ? getYouTubeVideoId(project.videoUrl) : null;

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Video demo ${project.title}`}
        >
          <button
            type="button"
            aria-label="Đóng video"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-slate-950/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-5xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-950 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 px-4 py-3 sm:px-5">
              <h3 className="truncate font-heading text-sm font-bold text-white sm:text-base">
                {project.title} — Video Demo
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
                aria-label="Đóng video"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              {videoId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
                  title={`Video demo ${project.title}`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full items-center justify-center px-6 text-center text-sm text-slate-400">
                  Link YouTube chưa hợp lệ. Hãy dùng dạng youtube.com/watch?v=... hoặc youtu.be/...
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
