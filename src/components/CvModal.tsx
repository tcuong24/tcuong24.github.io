import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import { Button } from './ui/Button';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const cvPath = '/_Tran_Van_Cuong_CV_Fresher_FullStack.pdf';
  const downloadFileName = 'Tran-Van-Cuong-Fullstack-Developer-CV.pdf';

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 12 }}
          className="relative w-full max-w-5xl h-[85vh] rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 overflow-hidden shadow-xl z-10 flex flex-col my-auto"
        >
          {/* Header Bar */}
          <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/60">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                  {language === 'vi' ? 'Curriculum Vitae — Trần Văn Cường' : 'Resume — Tran Van Cuong'}
                </h3>
                <span className="font-body text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Fullstack Developer Candidate
                </span>
              </div>
            </div>

            {/* Actions & Close */}
            <div className="flex items-center gap-2">
              <Button
                asAnchor
                href={cvPath}
                download={downloadFileName}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="h-9 px-3.5 text-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{language === 'vi' ? 'Tải CV PDF' : 'Download PDF'}</span>
              </Button>

              <a
                href={cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 font-body text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                title="Open PDF in new tab"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Tab mới</span>
              </a>

              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors ml-1 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* PDF Frame Viewer */}
          <div className="flex-1 w-full bg-slate-100 dark:bg-slate-950 relative">
            <iframe
              src={cvPath}
              title="Tran Van Cuong CV"
              className="w-full h-full border-none"
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
