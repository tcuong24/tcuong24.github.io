import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import { Globe, FileText, Menu, X, Code2 } from "lucide-react";
import { useLanguage } from "../context/useLanguage";
import { Container } from "./ui/Container";
import { ThemeToggle } from "./ui/ThermeToggle";
import { useTheme } from "../context/useTheme";
import avatar from "../assets/avatar.png";

interface NavbarProps {
  onOpenCvModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCvModal }) => {
  const { language, toggleLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [isCompact, setIsCompact] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldCompact = latest > 80;
    setIsCompact((current) => current === shouldCompact ? current : shouldCompact);
  });
  const navLinks = [
    { href: "#home", label: language === "vi" ? "Trang chủ" : "Home" },
    { href: "#projects", label: language === "vi" ? "Dự án" : "Projects" },
    { href: "#skills", label: language === "vi" ? "Kỹ năng" : "Skills" },
    { href: "#about", label: language === "vi" ? "Giới thiệu" : "About" },
    {
      href: "#experience",
      label: language === "vi" ? "Kinh nghiệm" : "Experience",
    },
    { href: "#contact", label: language === "vi" ? "Liên hệ" : "Contact" },
  ];

  return (
    <motion.header
      animate={{
        height: isCompact ? 56 : 72,
        width: isCompact ? "calc(100% - 32px)" : "100%",
        maxWidth: isCompact ? 1152 : 9999,
        top: isCompact ? 12 : 0,
        borderRadius: isCompact ? 18 : 0,
      }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className="sticky mx-auto z-50 flex items-center border
             border-slate-200/80 bg-white/90 backdrop-blur-md
             shadow-sm dark:border-slate-800 dark:bg-slate-950/85"
    >
      <Container className="flex items-center justify-between">
        {/* Brand Logo (Text + Mark) */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <AnimatePresence mode="wait" initial={false}>
            {isCompact ? (
              <motion.img
                key="avatar"
                src={avatar}
                alt="Trần Văn Cường"
                initial={{ opacity: 0, scale: 0.75, rotate: -8 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.2 }}
                className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-md ring-2 ring-blue-500/30 dark:border-slate-800"
              />
            ) : (
              <motion.div
                key="identity"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.18 }}
                className="flex items-center gap-2.5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs transition-colors group-hover:bg-blue-700">
                  <Code2 className="h-5 w-5" />
                </div>
                <div className="flex flex-col">
                  <span className="flex items-center gap-1.5 font-heading text-base font-bold tracking-tight text-slate-900 dark:text-white md:text-lg">
                    Trần Văn Cường
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="font-body text-[10px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    FULLSTACK DEV
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions (Theme Toggle, Language Toggle, View CV, Mobile Menu) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle (Dark Mode) */}
          <ThemeToggle isDark={theme === "dark"} toggleTheme={toggleTheme} />

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 font-body text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title={
              language === "vi"
                ? "Chuyển sang Tiếng Anh"
                : "Switch to Vietnamese"
            }
          >
            <Globe className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span className="uppercase">{language}</span>
          </button>

          {/* View Resume Button */}
          <button
            onClick={onOpenCvModal}
            className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-xl bg-blue-600 px-4 font-body text-xs font-semibold text-white hover:bg-blue-700 transition-all cursor-pointer shadow-xs"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{language === "vi" ? "Xem CV" : "View Resume"}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-300"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 right-0 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 shadow-lg overflow-hidden"
          >
            <Container className="py-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-body text-sm font-medium text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 py-1"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCvModal();
                  }}
                  className="w-full flex h-10 items-center justify-center gap-2 rounded-xl bg-blue-600 font-body text-xs font-semibold text-white"
                >
                  <FileText className="w-4 h-4" />
                  <span>{language === "vi" ? "Xem CV" : "View Resume"}</span>
                </button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
