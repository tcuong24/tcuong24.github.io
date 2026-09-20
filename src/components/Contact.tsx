import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLanguage } from '../context/useLanguage';
import {
  Phone,
  MapPin,
  Send,
  Copy,
  Check,
  Mail,
  ExternalLink,
  MessageCircle,
  FileText,
  RotateCcw,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { Button } from './ui/Button';

interface ContactProps {
  onOpenCvModal?: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenCvModal }) => {
  const { language } = useLanguage();
  const info = PORTFOLIO_DATA.personalInfo;

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastSubmittedInfo, setLastSubmittedInfo] = useState<{
    name: string;
    email: string;
    topic: string;
    message: string;
  } | null>(null);

  const [selectedTopic, setSelectedTopic] = useState<string>(
    language === 'vi' ? 'Cơ hội việc làm Fullstack' : 'Fullstack Job Opportunity'
  );

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const topics = [
    {
      vi: 'Cơ hội việc làm Fullstack',
      en: 'Fullstack Job Opportunity',
      icon: '💼',
    },
    {
      vi: 'Trao đổi dự án công nghệ',
      en: 'Project Collaboration',
      icon: '🚀',
    },
    {
      vi: 'Kết nối & Góp ý',
      en: 'Networking & Feedback',
      icon: '🤝',
    },
  ];

  const handleCopy = (text: string, type: 'email' | 'phone' | 'message') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } else if (type === 'phone') {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    } else if (type === 'message') {
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    }
  };

  const generateMailtoUrl = () => {
    const subject = encodeURIComponent(
      `[Portfolio Contact] [${selectedTopic}] - ${formData.name || 'Người liên hệ'}`
    );
    const body = encodeURIComponent(
      `Kính gửi anh Cường,\n\nTôi là: ${formData.name}\nEmail liên hệ: ${formData.email}\nChủ đề: ${selectedTopic}\n\nNội dung trao đổi:\n${formData.message}\n\n---\nTin nhắn được gửi từ Portfolio tcuong24.github.io`
    );
    return `mailto:${info.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const accessKey = info.web3formsAccessKey || '29fbabfc-0b14-4728-8d7e-f8dc8b69b3af';
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: `[Portfolio tcuong24.me] [${selectedTopic}] - ${formData.name.trim()}`,
          message: formData.message.trim(),
          topic: selectedTopic,
          from_name: `${formData.name.trim()} (via tcuong24.me)`,
          reply_to: formData.email.trim(),
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setLastSubmittedInfo({
          name: formData.name.trim(),
          email: formData.email.trim(),
          topic: selectedTopic,
          message: formData.message.trim(),
        });
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });

        confetti({
          particleCount: 100,
          spread: 75,
          origin: { y: 0.6 },
        });
      } else {
        throw new Error(
          data.message ||
            (language === 'vi'
              ? 'Không thể gửi tin nhắn trực tuyến. Vui lòng thử lại hoặc kết nối qua email/Zalo.'
              : 'Unable to deliver message online. Please try again or reach out via email/Zalo.')
        );
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : language === 'vi'
          ? 'Không thể kết nối máy chủ gửi thư. Vui lòng thử lại hoặc gửi qua ứng dụng Email.'
          : 'Failed to connect to email server. Please try again or open in your email client.';
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setSubmitError(null);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-20 lg:py-24 bg-white dark:bg-slate-950/60 border-b border-slate-200/80 dark:border-slate-800"
    >
      <Container>
        {/* Section Header */}
        <SectionHeading
          label="GET IN TOUCH"
          title={language === 'vi' ? 'Liên Hệ Với Tôi' : "Let's Work Together"}
          description={
            language === 'vi'
              ? 'Tôi đang tìm kiếm cơ hội vị trí Fresher / Junior Fullstack Developer (ReactJS, NodeJS/NestJS). Hãy kết nối để trao đổi trực tiếp!'
              : 'I am actively seeking Fresher / Junior Fullstack Developer roles (ReactJS, NodeJS/NestJS). Feel free to reach out directly!'
          }
          className="mb-10 md:mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Direct Info & Quick Actions */}
          <div className="lg:col-span-5 space-y-5">
            {/* Copy / Direct Email Box */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  {language === 'vi' ? 'Địa chỉ Email chính thức:' : 'Primary Direct Email:'}
                </span>
                <a
                  href={`mailto:${info.email}`}
                  className="font-body text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{language === 'vi' ? 'Gửi mail' : 'Open mail'}</span>
                </a>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
                <a
                  href={`mailto:${info.email}`}
                  className="font-mono text-sm font-bold text-slate-900 dark:text-white truncate hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {info.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(info.email, 'email')}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-3 font-body text-xs font-semibold text-white hover:bg-blue-700 transition-all shrink-0 cursor-pointer shadow-xs active:scale-95"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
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
            <div className="space-y-3.5">
              {/* Phone & Zalo */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400 border border-blue-200 dark:border-blue-900/60 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-body text-[11px] font-semibold text-slate-500 dark:text-slate-400 block uppercase">
                      {language === 'vi' ? 'SỐ ĐIỆN THOẠI / ZALO' : 'PHONE & ZALO'}
                    </span>
                    <a
                      href={`tel:${info.phone}`}
                      className="font-body text-sm font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {info.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <a
                    href={`https://zalo.me/${info.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 font-body text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Zalo</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(info.phone, 'phone')}
                    className="p-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-600 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 transition-colors"
                    title="Copy Phone"
                  >
                    {copiedPhone ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60 shrink-0">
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

                <a
                  href={`https://www.google.com/maps/search/${encodeURIComponent(info.location[language])}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  title="Google Maps"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Social Links & CV Viewer trigger */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <a
                  href={info.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 font-body text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white transition-all shadow-2xs"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={info.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 font-body text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white transition-all shadow-2xs"
                >
                  <LinkedinIcon className="w-4 h-4 text-blue-600" />
                  <span>LinkedIn</span>
                </a>
              </div>

              {onOpenCvModal && (
                <button
                  type="button"
                  onClick={onOpenCvModal}
                  className="inline-flex h-9 items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/80 px-3.5 font-body text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300 transition-all cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>{language === 'vi' ? 'Xem CV PDF' : 'View Resume'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-xs dark:border-slate-800 dark:bg-slate-900 relative">
              <h3 className="font-heading text-xl font-bold tracking-[-0.01em] text-slate-900 dark:text-white mb-2">
                {language === 'vi' ? 'Gửi Lời Nhắn Nhanh' : 'Send a Message'}
              </h3>
              <p className="font-body text-xs text-slate-500 dark:text-slate-400 mb-6">
                {language === 'vi'
                  ? 'Điền thông tin bên dưới để gửi email trực tiếp tới tôi, tôi sẽ phản hồi trong vòng 24 giờ.'
                  : 'Fill in the form below to send an email directly, I will respond within 24 hours.'}
              </p>

              {submitted ? (
                <div className="py-6 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border border-emerald-500/30 shadow-xs">
                    <CheckCircle2 className="w-9 h-9" />
                    <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                    </span>
                  </div>

                  <div className="space-y-1.5 max-w-lg">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 dark:bg-emerald-950/60 dark:border-emerald-900/60 dark:text-emerald-300 text-xs font-semibold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{language === 'vi' ? 'Đã chuyển thẳng vào Inbox' : 'Directly Delivered to Inbox'}</span>
                    </div>
                    <h4 className="font-heading text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
                      {language === 'vi' ? 'Cảm ơn bạn! Tin nhắn đã gửi thành công' : 'Thank You! Message Sent Successfully'}
                    </h4>
                    <p className="font-body text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {language === 'vi' ? (
                        <>
                          Nội dung tin nhắn đã được chuyển đến hòm thư{' '}
                          <strong className="text-slate-900 dark:text-white font-semibold">{info.email}</strong>. Tôi sẽ kiểm tra và phản hồi lại bạn qua{' '}
                          <strong className="text-slate-900 dark:text-white font-semibold">
                            {lastSubmittedInfo?.email || 'email của bạn'}
                          </strong>{' '}
                          trong thời gian sớm nhất!
                        </>
                      ) : (
                        <>
                          Your message was sent directly to{' '}
                          <strong className="text-slate-900 dark:text-white font-semibold">{info.email}</strong>. I will review and reply to{' '}
                          <strong className="text-slate-900 dark:text-white font-semibold">
                            {lastSubmittedInfo?.email || 'your email'}
                          </strong>{' '}
                          as soon as possible!
                        </>
                      )}
                    </p>
                  </div>

                  {lastSubmittedInfo && (
                    <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-left dark:border-slate-800 dark:bg-slate-950/60 space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-slate-800/80 pb-1.5">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {language === 'vi' ? 'Người gửi:' : 'From:'} {lastSubmittedInfo.name} ({lastSubmittedInfo.email})
                        </span>
                        <span className="font-semibold text-blue-600 dark:text-blue-400 truncate max-w-[160px]">
                          {lastSubmittedInfo.topic}
                        </span>
                      </div>
                      <p className="font-body text-xs text-slate-600 dark:text-slate-400 italic line-clamp-3">
                        "{lastSubmittedInfo.message}"
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <Button
                      type="button"
                      variant="primary"
                      onClick={handleResetForm}
                      className="h-10 px-4 text-xs inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{language === 'vi' ? 'Gửi tin nhắn khác' : 'Send Another'}</span>
                    </Button>

                    <a
                      href={`https://zalo.me/${info.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50/80 px-3.5 font-body text-xs font-semibold text-blue-700 hover:bg-blue-100 dark:border-blue-900/60 dark:bg-blue-950/40 dark:text-blue-300 transition-all shadow-xs"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Zalo ({info.phone})</span>
                    </a>

                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() =>
                        handleCopy(
                          `Người gửi: ${lastSubmittedInfo?.name || ''}\nEmail: ${lastSubmittedInfo?.email || ''}\nChủ đề: ${lastSubmittedInfo?.topic || ''}\nNội dung: ${lastSubmittedInfo?.message || ''}`,
                          'message'
                        )
                      }
                      className="h-10 px-3.5 text-xs inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{language === 'vi' ? 'Đã chép' : 'Copied'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{language === 'vi' ? 'Sao chép nội dung' : 'Copy'}</span>
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Error Notification Banner */}
                  {submitError && (
                    <div className="p-3.5 rounded-xl border border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300 text-xs space-y-2">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span className="flex-1 font-medium">{submitError}</span>
                      </div>
                      <div className="flex items-center gap-3 pl-6 pt-1 text-[11px]">
                        <a
                          href={generateMailtoUrl()}
                          className="font-semibold underline hover:text-red-800 dark:hover:text-red-200 inline-flex items-center gap-1"
                        >
                          <Mail className="w-3 h-3" />
                          <span>{language === 'vi' ? 'Mở gửi bằng ứng dụng Email' : 'Open in Mail App'}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitError(null)}
                          className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
                        >
                          {language === 'vi' ? 'Đóng thông báo' : 'Dismiss'}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Topic Selector Chips */}
                  <div className="space-y-1.5">
                    <label className="font-body text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                      {language === 'vi' ? 'Chủ đề trao đổi' : 'Inquiry Topic'}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {topics.map((t) => {
                        const label = t[language];
                        const isSelected = selectedTopic === label;
                        return (
                          <button
                            key={t.vi}
                            type="button"
                            disabled={isSubmitting}
                            onClick={() => setSelectedTopic(label)}
                            className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-body text-xs font-semibold transition-all ${
                              isSelected
                                ? 'bg-blue-600 text-white shadow-xs'
                                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
                            } ${isSubmitting ? 'opacity-60 cursor-not-allowed' : ''}`}
                          >
                            <span>{t.icon}</span>
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name and Email Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-body text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                        {language === 'vi' ? 'Họ và tên của bạn' : 'Your Name'} *
                      </label>
                      <input
                        type="text"
                        required
                        disabled={isSubmitting}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={language === 'vi' ? 'Ví dụ: Nguyễn Văn A' : 'e.g. John Doe'}
                        className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 font-body text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-body text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                        {language === 'vi' ? 'Email liên hệ lại' : 'Your Email'} *
                      </label>
                      <input
                        type="email"
                        required
                        disabled={isSubmitting}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="h-11 w-full rounded-xl border border-slate-300 bg-white px-4 font-body text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1">
                    <label className="font-body text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                      {language === 'vi' ? 'Nội dung tin nhắn' : 'Message'} *
                    </label>
                    <textarea
                      required
                      rows={4}
                      disabled={isSubmitting}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        language === 'vi'
                          ? 'Xin chào Cường, chúng tôi muốn trao đổi về vị trí Fullstack Developer / dự án...'
                          : 'Hello Cuong, we would like to discuss a Fullstack Developer opportunity / project...'
                      }
                      className="w-full min-h-28 resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 font-body text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white disabled:opacity-60 disabled:cursor-not-allowed"
                    />
                  </div>

                  <div className="space-y-2">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                      className="w-full h-11 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{language === 'vi' ? 'Đang gửi thư đến Cường...' : 'Sending to Cuong...'}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>{language === 'vi' ? 'Gửi Lời Nhắn Trực Tiếp' : 'Send Message Directly'}</span>
                        </>
                      )}
                    </Button>
                    <p className="text-[11px] text-center text-slate-500 dark:text-slate-400">
                      ⚡{' '}
                      {language === 'vi'
                        ? 'Tin nhắn được chuyển trực tiếp vào hộp thư cá nhân của Cường (cuongtran0413@gmail.com)'
                        : "Directly delivered to Cuong's personal inbox (cuongtran0413@gmail.com)"}
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
