import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/useLanguage';

const sections = [
  { id: 'projects', vi: 'Dự án', en: 'Projects' },
  { id: 'skills', vi: 'Kỹ năng', en: 'Skills' },
  { id: 'about', vi: 'Giới thiệu', en: 'About' },
  { id: 'experience', vi: 'Kinh nghiệm', en: 'Experience' },
  { id: 'education', vi: 'Học vấn', en: 'Education' },
  { id: 'contact', vi: 'Liên hệ', en: 'Contact' },
] as const;

export const PageTableOfContents: React.FC = () => {
  const { language } = useLanguage();
  const [activeSection, setActiveSection] = useState('projects');
  const isNavigatingRef = useRef(false);
  const navigationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault();
    isNavigatingRef.current = true;
    setActiveSection(sectionId);

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
    window.history.replaceState(null, '', `#${sectionId}`);

    if (navigationTimerRef.current) clearTimeout(navigationTimerRef.current);
    navigationTimerRef.current = setTimeout(() => {
      isNavigatingRef.current = false;
    }, 900);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isNavigatingRef.current) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.1, 0.25] },
    );     

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
      if (navigationTimerRef.current) clearTimeout(navigationTimerRef.current);
    };
  }, []);

  return (
    <motion.aside
      initial={{ opacity: 0, x: 64 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, amount: 0.05 }}
      transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
      className="hidden bg-white px-5 dark:bg-slate-950/60 lg:block"
    >
      <nav className="sticky top-24 rounded-3xl bg-inherit p-5 backdrop-blur-md transition-colors duration-500 dark:bg-slate-900/90">


        <div className="relative flex flex-col gap-2">
          {/* Vertical timeline rail */}
          <div className="absolute bottom-5 left-[9px] top-5 w-px bg-slate-200 dark:bg-slate-700" />

          {sections.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => handleNavigation(event, item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`group relative flex min-h-12 items-center justify-between rounded-2xl py-3 pl-8 pr-3 font-body text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400'
                }`}
              >
                <span className="absolute left-1 top-1/2 z-10 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900" />

                {isActive && (
                  <motion.span
                    layoutId="active-timeline-dot"
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1 top-1/2 z-20 -mt-1.5 h-3 w-3 rounded-full bg-blue-600 ring-4 ring-blue-600/15 dark:bg-blue-400 dark:ring-blue-400/15"
                    transition={{ type: 'spring', stiffness: 320, damping: 30, mass: 0.65 }}
                  />
                )}

                <span className="relative z-10">{item[language]}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </motion.aside>
  );
};
