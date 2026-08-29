import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Grid2X2, List } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { useLanguage } from '../context/useLanguage';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { ProjectCard } from './ui/ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';
import { ProjectVideoModal } from './ProjectVideoModal';

export const Projects: React.FC = () => {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'All' | 'Fullstack' | 'Frontend' | 'Backend'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [videoProject, setVideoProject] = useState<Project | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const categories: ('All' | 'Fullstack' | 'Frontend' | 'Backend')[] = ['All', 'Fullstack', 'Frontend', 'Backend'];

  const filteredProjects = activeCategory === 'All'
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-16 md:py-20 lg:py-24 bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800">
      <Container>
        <div>
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="min-w-0"
          >
            {/* Section Header */}
            <div className="mb-10 md:mb-12 flex flex-col items-center space-y-6">
              <SectionHeading
                label="PORTFOLIO SHOWCASE"
                title={language === 'vi' ? 'Dự Án Nổi Bật' : 'Featured Projects'}
                description={
                  language === 'vi'
                    ? 'Tổng hợp các ứng dụng web thực tế tôi đã thiết kế và phát triển, tập trung vào trải nghiệm người dùng, kiến trúc backend và hiệu năng.'
                    : 'A curated selection of real-world web applications built with modern frontend and backend architectures.'
                }
              />

              {/* Category Filter Pills */}
              <div className="flex w-full flex-col items-center justify-between gap-4 pt-2 sm:flex-row">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`cursor-pointer rounded-full px-4 py-2 font-body text-xs font-semibold transition-all ${
                        activeCategory === cat
                          ? 'bg-blue-600 text-white shadow-xs dark:bg-blue-600'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {cat === 'All' ? (language === 'vi' ? 'Tất cả dự án' : 'All Projects') : cat}
                    </button>
                  ))}
                </div>

                <div className="flex shrink-0 items-center rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-900" aria-label={language === 'vi' ? 'Kiểu hiển thị dự án' : 'Project view'}>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-pressed={viewMode === 'list'}
                    title={language === 'vi' ? 'Dạng danh sách' : 'List view'}
                    className={`flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors ${
                      viewMode === 'list'
                        ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    <List className="h-4 w-4" />
                    <span>{language === 'vi' ? 'Danh sách' : 'List'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-pressed={viewMode === 'grid'}
                    title={language === 'vi' ? 'Dạng thẻ' : 'Grid view'}
                    className={`flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-800 dark:text-blue-400'
                        : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                    }`}
                  >
                    <Grid2X2 className="h-4 w-4" />
                    <span>{language === 'vi' ? 'Thẻ' : 'Grid'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Project Card Grid */}
            <motion.div
              layout
              className={viewMode === 'list' ? 'grid grid-cols-1 gap-6' : 'grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3'}
            >
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard
                    project={project}
                    onOpenDetails={(p) => setSelectedProject(p)}
                    onOpenVideo={(p) => setVideoProject(p)}
                    variant={viewMode}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </Container>

      {/* Case Study Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ProjectVideoModal
        project={videoProject}
        onClose={() => setVideoProject(null)}
      />
    </section>
  );
};
