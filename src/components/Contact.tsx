import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLanguage } from '../context/useLanguage';
import { Phone, MapPin, Send, Copy, Check, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';

interface ContactProps {
  onOpenCvModal: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenCvModal }) => {
  const { language } = useLanguage();
  const info = PORTFOLIO_DATA.personalInfo;

  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(info.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-16 md:py-20 lg:py-24 bg-white dark:bg-slate-950/60 border-b border-slate-200/80 dark:border-slate-800">
      <Container>
        {/* Section Header */}
        <SectionHeading
          label="GET IN TOUCH"
          title={language === 'vi' ? 'Liên Hệ Với Tôi' : "Let's Work Together"}
          description={
            language === 'vi'
              ? 'Tôi đang tìm kiếm cơ hội vị trí Fresher / Junior Fullstack Developer. Hãy kết nối để trao đổi công việc!'
              : 'I am actively seeking Fullstack Developer opportunities. Feel free to drop a message or reach out directly.'
          }
          className="mb-10 md:mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Direct Info & Copy Button */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Copy Email Box */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-3">
              <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                {language === 'vi' ? 'Địa chỉ Email chính thức:' : 'Primary Direct Email:'}
              </span>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                <span className="font-mono text-sm font-bold text-slate-900 dark:text-white truncate">
                  {info.email}
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3 font-body text-xs font-semibold text-white hover:bg-blue-700 transition-all shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{language === 'vi' ? 'Đã chép' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{language === 'vi' ? 'Sao chép' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Quick Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-body text-[11px] font-semibold text-slate-500 dark:text-slate-400 block uppercase">
                    {language === 'vi' ? 'SỐ ĐIỆN THOẠI' : 'PHONE NUMBER'}
                  </span>
                  <a href={`tel:${info.phone}`} className="font-body text-sm font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
                    {info.phone}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-body text-[11px] font-semibold text-slate-500 dark:text-slate-400 block uppercase">
                    {language === 'vi' ? 'ĐỊA ĐIỂM' : 'LOCATION'}
                  </span>
                  <span className="font-body text-sm font-bold text-slate-900 dark:text-white">
                    {info.location[language]}
                  </span>
                </div>
              </div>

            </div>

            {/* CV & Social Links */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-4">
              <Button onClick={onOpenCvModal} variant="primary" className="w-full">
                <FileText className="w-4 h-4" />
                <span>{language === 'vi' ? 'Xem & Tải File CV PDF' : 'View & Download CV PDF'}</span>
              </Button>

              <div className="flex items-center justify-center gap-4 pt-2">
                <a
                  href={info.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 font-body text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={info.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 font-body text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form (Input specs per Section 18) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900 relative">
              
              <h3 className="font-heading text-xl font-bold tracking-[-0.01em] text-slate-900 dark:text-white mb-6">
                {language === 'vi' ? 'Gửi Lời Nhắn Nhanh' : 'Send a Message'}
              </h3>

              {submitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'vi' ? 'Cảm ơn bạn đã liên hệ!' : 'Thank you for your message!'}
                  </h4>
                  <p className="font-body text-sm text-slate-600 dark:text-slate-400 max-w-sm">
                    {language === 'vi'
                      ? 'Lời nhắn của bạn đã được gửi thành công. Tôi sẽ phản hồi lại sớm nhất!'
                      : 'Your message has been sent successfully. I will get back to you shortly!'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="font-body text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                      {language === 'vi' ? 'Họ và tên của bạn' : 'Your Name'} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={language === 'vi' ? 'Ví dụ: Nguyễn Văn A' : 'e.g. John Doe'}
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 font-body text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-body text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                      {language === 'vi' ? 'Email liên hệ' : 'Email Address'} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 font-body text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-body text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                      {language === 'vi' ? 'Nội dung tin nhắn' : 'Message'} *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={language === 'vi' ? 'Nhập thông tin trao đổi công việc...' : 'Tell me about the project or role...'}
                      className="w-full min-h-32 resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 font-body text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                    />
                  </div>

                  <Button type="submit" variant="primary" className="w-full">
                    <Send className="w-4 h-4" />
                    <span>{language === 'vi' ? 'Gửi Lời Nhắn' : 'Send Message'}</span>
                  </Button>
                </form>
              )}

            </div>
          </div>

        </div>
      </Container>
    </section>
  );
};
