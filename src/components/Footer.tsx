import React, { useEffect, useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLanguage } from '../context/useLanguage';
import { getVisitorCount } from '../utils/visitorCounter';
import { Code2, ArrowUp, Eye, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Container } from './ui/Container';

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const info = PORTFOLIO_DATA.personalInfo;
  const [visitorCount, setVisitorCount] = useState<number>(1248);

  useEffect(() => {
    setVisitorCount(getVisitorCount());
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 md:py-10 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
      <Container className="space-y-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          {/* Brand & Title */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Code2 className="w-4 h-4" />
              </div>
              <span className="font-heading font-bold text-base text-slate-900 dark:text-white tracking-tight">
                {info.name[language]}
              </span>
              <span className="font-body text-[10px] font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-900/60 uppercase">
                FULLSTACK
              </span>
            </div>
            <p className="font-body text-xs text-slate-500 dark:text-slate-400 max-w-md">
              {info.shortBio[language]}
            </p>
          </div>

          {/* Visitor Counter & Socials */}
          <div className="flex flex-wrap items-center gap-4">
            
            {/* Visitor Counter */}
            <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 dark:border-slate-800 dark:bg-slate-900 shadow-2xs flex items-center gap-2.5">
              <Eye className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <div className="text-left">
                <span className="font-body text-[10px] font-semibold text-slate-500 dark:text-slate-400 block uppercase">
                  {language === 'vi' ? 'Lượt xem Portfolio' : 'Portfolio Visits'}
                </span>
                <span className="font-heading text-xs font-bold text-slate-900 dark:text-white">
                  {visitorCount.toLocaleString()} {language === 'vi' ? 'lượt' : 'views'}
                </span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-2">
              <a
                href={info.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white transition-all shadow-2xs"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={info.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white transition-all shadow-2xs"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${info.email}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white transition-all shadow-2xs"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

        {/* Bottom Bar & Back to Top */}
        <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-xs font-medium text-slate-500 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {info.name[language]}. Built with React, TypeScript & Tailwind CSS.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-body text-xs font-medium text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 transition-colors cursor-pointer group"
          >
            <span>{language === 'vi' ? 'Cuộn lên đầu trang' : 'Back to top'}</span>
            <div className="p-1 rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 group-hover:border-blue-500">
              <ArrowUp className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            </div>
          </button>
        </div>

      </Container>
    </footer>
  );
};
