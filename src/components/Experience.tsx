import React from 'react';
import { motion } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLanguage } from '../context/useLanguage';
import { Calendar, Award, CheckCircle2 } from 'lucide-react';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';

export const Experience: React.FC = () => {
  const { language } = useLanguage();
  const experiences = PORTFOLIO_DATA.experiences;

  return (
    <section id="experience" className="py-16 md:py-20 lg:py-24 bg-white dark:bg-slate-950/60 border-b border-slate-200/80 dark:border-slate-800">
      <Container>
        {/* Section Header */}
        <SectionHeading
          label="CAREER JOURNEY"
          title={language === 'vi' ? 'Kinh Nghiệm Làm Việc' : 'Work Experience'}
          description={
            language === 'vi'
              ? 'Quá trình thực tập thực tế tại doanh nghiệp và xây dựng các dự án phần mềm.'
              : 'Professional internship background and practical software development experience.'
          }
          className="mb-10 md:mb-12"
        />

        {/* Timeline List */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800 space-y-8 md:space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative group"
            >
              {/* Timeline Node Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-4 w-4 rounded-full border-2 border-blue-600 bg-white dark:bg-slate-950 transition-transform group-hover:scale-125 shadow-2xs" />

              {/* Experience Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 transition-all space-y-5">
                
                {/* Header: Company & Role */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="font-heading text-xl font-bold tracking-[-0.01em] text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {exp.role[language]}
                    </h3>
                    <div className="font-body text-sm font-semibold text-blue-600 dark:text-blue-400 mt-0.5">
                      {exp.company[language]}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-body text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      {exp.period}
                    </span>
                    <span className="font-body text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {exp.type[language]}
                    </span>
                  </div>
                </div>

                {/* Responsibilities List */}
                <div className="space-y-2">
                  <h4 className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    {language === 'vi' ? 'Công việc đã thực hiện:' : 'Key Responsibilities:'}
                  </h4>
                  <ul className="space-y-2">
                    {exp.responsibilities[language].map((res, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 font-body text-sm leading-6 text-slate-600 dark:text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-2 shrink-0" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Achievements */}
                {exp.achievements[language].length > 0 && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/20 p-4 space-y-2">
                    <div className="flex items-center gap-1.5 font-heading text-xs font-bold text-emerald-800 dark:text-emerald-400">
                      <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <span>{language === 'vi' ? 'Kết quả & Thành tích đạt được:' : 'Key Outcomes & Achievements:'}</span>
                    </div>
                    <ul className="space-y-1">
                      {exp.achievements[language].map((ach, aIdx) => (
                        <li key={aIdx} className="flex items-start gap-2 font-body text-xs font-medium text-emerald-950 dark:text-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-body text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
