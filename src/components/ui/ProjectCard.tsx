import React from 'react';
import type { Project } from '../../data/portfolioData';
import { useLanguage } from '../../context/useLanguage';
import { ExternalLink, Info, PlayCircle } from 'lucide-react';
import { GithubIcon } from '../Icons';

interface ProjectCardProps {
  project: Project;
  onOpenDetails: (project: Project) => void;
  onOpenVideo: (project: Project) => void;
  variant?: 'list' | 'grid';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenDetails,
  onOpenVideo,
  variant = 'grid',
}) => {
  const { language } = useLanguage();
  const isList = variant === 'list';

  return (
    <div
      className={`group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:border-slate-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/70 dark:hover:border-slate-700 ${
        isList
          ? 'flex flex-col md:min-h-72 md:flex-row'
          : 'flex flex-col justify-between hover:-translate-y-1'
      }`}
    >
      {/* Image thumbnail (aspect 16/10) */}
      <div
        className={`relative shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-800 ${
          isList ? 'aspect-[16/10] w-full md:aspect-auto md:w-[42%] lg:w-[38%]' : 'aspect-[16/10] w-full'
        }`}
      >
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {/* Category tag */}
        <span className="absolute top-3 left-3 rounded-full border border-slate-200 bg-white/90 px-3 py-1 font-body text-xs font-semibold text-blue-600 shadow-xs dark:border-slate-700 dark:bg-slate-900/90 dark:text-blue-400">
          {project.category}
        </span>
      </div>

      {/* Content Body */}
      <div className={`flex flex-grow flex-col justify-between gap-5 p-5 md:p-6 ${isList ? 'lg:p-8' : ''}`}>
        <div className="space-y-2">
          <h3 className={`font-heading font-bold tracking-[-0.01em] text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400 ${isList ? 'text-xl lg:text-2xl' : 'text-xl'}`}>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              {project.title}
            </a>
          </h3>
          <p className={`font-body text-sm text-slate-600 dark:text-slate-400 ${isList ? 'leading-7' : 'line-clamp-2 leading-6'}`}>
            {project.description[language]}
          </p>
        </div>

        <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, isList ? 10 : 4).map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-body text-xs font-medium text-slate-700 dark:border-slate-700/60 dark:bg-slate-800/80 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > (isList ? 10 : 4) && (
              <span className="inline-flex items-center rounded-lg bg-slate-100 px-2 py-1 font-body text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                +{project.techStack.length - (isList ? 10 : 4)}
              </span>
            )}
          </div>

          {/* Action Links */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              onClick={() => onOpenDetails(project)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
              <span>{language === 'vi' ? 'Xem chi tiết' : 'View case study'}</span>
            </button>

            <div className="flex items-center gap-3">
              {project.videoUrl && (
                <button
                  type="button"
                  onClick={() => onOpenVideo(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 transition-colors hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                  title={language === 'vi' ? 'Xem video demo' : 'Watch demo video'}
                >
                  <PlayCircle className="h-4 w-4" />
                  <span className="hidden sm:inline">{language === 'vi' ? 'Demo' : 'Demo'}</span>
                </button>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  title="Live Demo"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                title="Source Code"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
