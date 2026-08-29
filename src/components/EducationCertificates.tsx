import React from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLanguage } from '../context/useLanguage';
import { GraduationCap, Award, BookOpen, CheckCircle } from 'lucide-react';
import { Container } from './ui/Container';

export const EducationCertificates: React.FC = () => {
  const { language } = useLanguage();
  const edu = PORTFOLIO_DATA.education[0];
  const certs = PORTFOLIO_DATA.certificates;

  return (
    <section id="education" className="py-16 md:py-20 lg:py-24 bg-white dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Education */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 dark:border-slate-800 dark:bg-slate-900">
              <GraduationCap className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
                ACADEMIC BACKGROUND
              </span>
            </div>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.02em] text-slate-900 dark:text-white md:text-4xl">
              {language === 'vi' ? 'Học Vấn' : 'Education'}
            </h2>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading text-xl font-bold tracking-[-0.01em] text-slate-900 dark:text-white">
                    {edu.institution[language]}
                  </h3>
                  <div className="font-body text-sm font-semibold text-blue-600 dark:text-blue-400 mt-1">
                    {edu.degree[language]}
                  </div>
                </div>
                <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-body text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 shrink-0">
                  {edu.period}
                </span>
              </div>

              {edu.gpa && (
                <div className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 font-body text-xs font-bold text-blue-700 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300">
                  <span>GPA:</span>
                  <span className="text-slate-900 dark:text-white">{edu.gpa}</span>
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <span>{language === 'vi' ? 'Các môn học liên quan chính:' : 'Relevant Coursework:'}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {edu.courses[language].map((course, idx) => (
                    <div key={idx} className="flex items-center gap-2 font-body text-xs font-medium text-slate-700 dark:text-slate-300 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60 p-2.5">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Certificates */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 dark:border-slate-800 dark:bg-slate-900">
              <Award className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-blue-600 dark:text-blue-400">
                CERTIFICATIONS
              </span>
            </div>

            <h2 className="font-heading text-3xl font-bold leading-tight tracking-[-0.02em] text-slate-900 dark:text-white md:text-4xl">
              {language === 'vi' ? 'Chứng Chỉ Chuyên Môn' : 'Certificates'}
            </h2>

            <div className="space-y-4">
              {certs.map((cert, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 flex items-center justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition-all"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-body text-[10px] font-bold text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-blue-400">
                        {cert.badge}
                      </span>
                      <span className="font-body text-xs font-semibold text-slate-500 dark:text-slate-400">{cert.issueDate}</span>
                    </div>
                    <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                      {cert.title}
                    </h4>
                    <p className="font-body text-xs font-medium text-slate-500 dark:text-slate-400">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800 shrink-0">
                    <Award className="w-5 h-5 text-amber-500" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </Container>
    </section>
  );
};
