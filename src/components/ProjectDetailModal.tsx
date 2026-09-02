import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, CheckCircle2, AlertCircle, Cpu, User, Target } from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { useLanguage } from '../context/useLanguage';
import { GithubIcon } from './Icons';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const { language } = useLanguage();

  if (!project) return null;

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

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 12 }}
          className="relative w-full max-w-4xl max-h-[90vh] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xl z-10 flex flex-col my-auto"
        >
          {/* Header */}
          <div className="p-5 md:p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/60">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-body text-xs font-semibold text-blue-600 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-400">
                {project.category}
              </span>
              <h3 className="font-heading text-xl font-bold tracking-[-0.01em] text-slate-900 dark:text-white">
                {project.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content (Scrollable) */}
          <div className="p-5 md:p-6 lg:p-7 overflow-y-auto space-y-6">
            {/* Image Banner */}
            <div className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 aspect-video shadow-xs">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 rounded-full border border-emerald-300 bg-white/90 px-3 py-1 font-body text-xs font-semibold text-emerald-700 shadow-2xs dark:border-emerald-800 dark:bg-slate-900/90 dark:text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                {project.status[language]}
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center gap-3">
              {project.demoUrl && (

                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-blue-600 px-5 font-body text-sm font-semibold text-white hover:bg-blue-700 transition-all shadow-xs"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>{language === 'vi' ? 'Xem Live Demo' : 'View Live Demo'}</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 font-body text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>{language === 'vi' ? 'Mã nguồn GitHub' : 'Source Code'}</span>
                </a>
              )}

            </div>

            {/* Problem & Role Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60 p-5 space-y-2">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-heading text-sm font-bold">
                  <Target className="w-4 h-4" />
                  <span>{language === 'vi' ? 'Bài toán giải quyết' : 'Problem Solved'}</span>
                </div>
                <p className="font-body text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {project.problem[language]}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60 p-5 space-y-2">
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-heading text-sm font-bold">
                  <User className="w-4 h-4" />
                  <span>{language === 'vi' ? 'Vai trò đảm nhận' : 'My Role'}</span>
                </div>
                <p className="font-body text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {project.role[language]}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-3">
              <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>{language === 'vi' ? 'Chức năng chính' : 'Key Features'}</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features[language].map((feature, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/40 p-3.5 flex items-start gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-2 shrink-0" />
                    <span className="font-body text-sm text-slate-700 dark:text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Challenges */}
            <div className="rounded-xl border border-amber-200 bg-amber-50/60 dark:border-amber-900/60 dark:bg-amber-950/20 p-5 space-y-2">
              <h4 className="font-heading text-base font-bold text-amber-800 dark:text-amber-400 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                <span>{language === 'vi' ? 'Thách thức kỹ thuật & Giải pháp' : 'Technical Challenge & Solution'}</span>
              </h4>
              <p className="font-body text-sm leading-6 text-amber-900 dark:text-amber-200">
                {project.challenges[language]}
              </p>
            </div>

            {/* Tech Stack Badges */}
            <div className="space-y-3">
              <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span>{language === 'vi' ? 'Công nghệ sử dụng' : 'Technologies Used'}</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 font-body text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
