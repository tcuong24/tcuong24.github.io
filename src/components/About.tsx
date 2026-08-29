import React from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLanguage } from '../context/useLanguage';
import { UserCheck, Sparkles, CheckCircle, GraduationCap } from 'lucide-react';
import { Container } from './ui/Container';

export const About: React.FC = () => {
  const { language } = useLanguage();
  const about = PORTFOLIO_DATA.aboutMe;

  return (
    <section id="about" className="py-16 md:py-20 lg:py-24 bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 dark:border-slate-800 dark:bg-slate-900 w-fit">
              <UserCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
                ABOUT ME
              </span>
            </div>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.02em] text-slate-900 dark:text-white md:text-4xl">
              {language === 'vi' ? 'Đam mê lập trình & Tư duy xây dựng sản phẩm' : 'Passionate Developer & Product Architecture'}
            </h2>

            {/* University Highlight Card */}
            <div className="flex items-center gap-3.5 p-4 rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900 shadow-2xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400 shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                  {language === 'vi' ? 'Trường Đại học Công nghiệp Hà Nội' : 'Hanoi University of Industry'}
                </h4>
                <p className="font-body text-xs text-slate-500 dark:text-slate-400">
                  {language === 'vi' ? 'Chuyên ngành Công nghệ Thông tin (2022–2026)' : 'Information Technology (2022–2026)'}
                </p>
              </div>
            </div>

            {/* Highlight Items */}
            <div className="space-y-3 pt-2">
              {about.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="font-body text-sm font-medium text-slate-700 dark:text-slate-300">
                    {highlight[language]}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Bio Paragraphs */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-6"
          >
            <div className="flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
              <Sparkles className="w-4 h-4" />
              <span>FULLSTACK DEVELOPER MINDSET</span>
            </div>

            <div className="font-body text-base font-normal leading-7 text-slate-600 dark:text-slate-300 space-y-4 whitespace-pre-line max-w-2xl">
              {about[language]}
            </div>

            {/* Quick Core Competency Grid */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60">
                <span className="block font-body text-xs font-semibold text-slate-500 dark:text-slate-400">FRONTEND</span>
                <span className="font-heading text-sm font-bold text-blue-600 dark:text-blue-400">React & Next.js</span>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60">
                <span className="block font-body text-xs font-semibold text-slate-500 dark:text-slate-400">BACKEND</span>
                <span className="font-heading text-sm font-bold text-indigo-600 dark:text-indigo-400">Node & Spring Boot</span>
              </div>
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60 col-span-2 sm:col-span-1">
                <span className="block font-body text-xs font-semibold text-slate-500 dark:text-slate-400">DATABASE</span>
                <span className="font-heading text-sm font-bold text-emerald-600 dark:text-emerald-400">PostgreSQL & Redis</span>
              </div>
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};
