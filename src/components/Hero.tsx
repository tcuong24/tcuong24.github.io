import React from "react";
import { motion } from "motion/react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { useLanguage } from "../context/useLanguage";
import { FileText, ArrowRight, Mail, Sparkles, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { Container } from "./ui/Container";
import { Button } from "./ui/Button";

interface HeroProps {
  onOpenCvModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCvModal }) => {
  const { language } = useLanguage();
  const info = PORTFOLIO_DATA.personalInfo;

  return (
    <section
      id="home"
      className="flex min-h-[calc(100vh-64px)] items-center py-20 md:py-24 lg:py-28 bg-slate-50/50 dark:bg-slate-950/60 border-b border-slate-200/80 dark:border-slate-800"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Section Label / Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 dark:border-slate-800 dark:bg-slate-900 w-fit shadow-2xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="font-body text-xs font-semibold text-slate-700 dark:text-slate-300">
                {info.status[language]}
              </span>
            </div>

            {/* Hero Heading (Manrope 700/800) */}
            <div className="space-y-3">
              <h1 className="font-heading text-4xl font-bold leading-[1.1] tracking-[-0.03em] sm:text-3xl lg:text-5xl text-slate-900 dark:text-white">
                {language === "vi" ? "Xin chào, tôi là " : "Hello, I'm "}
                <br />
                <span className="text-blue-600 dark:text-blue-400">
                  {info.name[language]}
                </span>
              </h1>

              <div className="flex flex-wrap items-center gap-2 font-body text-base md:text-lg font-semibold text-slate-700 dark:text-slate-300">
                <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400 inline shrink-0" />
                <span>{info.title[language]}</span>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <span className="font-body text-sm font-normal text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400" />{" "}
                  {info.location[language]}
                </span>
              </div>
            </div>

            {/* Subtext Body */}
            <p className="font-body text-base md:text-lg font-normal leading-7 text-slate-600 dark:text-slate-300 max-w-xl md:max-w-2xl">
              {info.shortBio[language]}
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "Node.js",
                "Spring Boot",
                "TypeScript",
                "PostgreSQL",
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1 font-body text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons (Section 14 Button Specs) */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asAnchor href="#projects" variant="primary">
                <span>
                  {language === "vi" ? "Xem dự án nổi bật" : "Explore Projects"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button onClick={onOpenCvModal} variant="secondary">
                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>
                  {language === "vi" ? "Xem & Tải CV" : "View & Download CV"}
                </span>
              </Button>

              <a
                href="#contact"
                className="font-body text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white px-3 py-2 transition-colors"
              >
                {language === "vi" ? "Liên hệ" : "Contact"}
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                {language === "vi" ? "KẾT NỐI:" : "CONNECT:"}
              </span>
              <a
                href={info.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white transition-all shadow-2xs"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={info.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white transition-all shadow-2xs"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${info.email}`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-white transition-all shadow-2xs"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Developer Profile / Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            {/* Developer Profile Card */}
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-800 dark:bg-slate-900 sm:p-7">
              <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative flex items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-body text-xs font-semibold text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {language === 'vi' ? 'Sẵn sàng làm việc' : 'Available for work'}
                </div>

                <span className="font-body text-xs text-slate-400">
                  Hanoi, Vietnam
                </span>
              </div>

              <div className="relative mt-7">
                <span className="font-body text-xs font-bold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
                  Fullstack Developer
                </span>

                <h3 className="mt-3 font-heading text-2xl font-bold leading-tight text-slate-900 dark:text-white">
                  {language === 'vi'
                    ? 'Xây dựng sản phẩm từ giao diện đến hệ thống backend.'
                    : 'Building products from interface to backend systems.'}
                </h3>

                <p className="mt-3 font-body text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {language === 'vi'
                    ? 'Tập trung vào trải nghiệm người dùng, kiến trúc rõ ràng, hiệu năng và khả năng bảo trì.'
                    : 'Focused on user experience, clean architecture, performance, and maintainability.'}
                </p>
              </div>

              <div className="relative mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
                <span className="font-body text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                  Core technology stack
                </span>

                <div className="mt-3 flex flex-wrap gap-2">
                  {['React', 'Next.js', 'TypeScript', 'Node.js', 'Spring Boot', 'PostgreSQL'].map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-body text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="mt-4 grid w-full max-w-md grid-cols-3 gap-3">
              {info.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-white p-3.5 text-center shadow-2xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <span className="font-heading text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {stat.number}
                  </span>
                  <span className="font-body text-xs font-medium text-slate-500 dark:text-slate-400 block mt-1">
                    {stat.label[language]}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
