import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { SkillCategory } from '../data/portfolioData';
import { useLanguage } from '../context/useLanguage';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';

const SKILL_ICON_SLUGS: Record<string, string> = {
  ReactJS: 'react',
  'Next.js': 'nextjs',
  TypeScript: 'ts',
  'Tailwind CSS': 'tailwind',
  'Ant Design': 'antd',
  'Zustand / Redux': 'redux',
  'Node.js': 'nodejs',
  'Express.js': 'express',
  NestJS: 'nestjs',
  Java: 'java',
  'Spring Boot': 'spring',
  'Spring Cloud': 'spring',
  'REST API': 'postman',
  PostgreSQL: 'postgres',
  MySQL: 'mysql',
  MongoDB: 'mongodb',
  Redis: 'redis',
  'Apache Kafka': 'kafka',
  RabbitMQ: 'rabbitmq',
  'Prisma ORM': 'prisma',
  'JPA / Hibernate': 'hibernate',
  'Git & GitHub': 'github',
  Docker: 'docker',
  'GitHub Actions (CI/CD)': 'githubactions',
  'Postman & Swagger': 'postman',
  Playwright: 'playwright',
  'Nylas API': 'gmail',
  'Gemini API': 'ai',
  'Vercel, Render, Supabase': 'supabase',
};

const SKILL_DESCRIPTIONS: Record<string, { vi: string; en: string }> = {
  ReactJS: { vi: 'Xây dựng giao diện theo component, quản lý state và tối ưu quá trình render cho ứng dụng tương tác.', en: 'Building component-driven interfaces, managing state, and optimizing rendering for interactive applications.' },
  'Next.js': { vi: 'Phát triển ứng dụng React fullstack với routing, SSR, tối ưu SEO và hiệu năng tải trang.', en: 'Developing full-stack React applications with routing, SSR, SEO, and page-performance optimization.' },
  TypeScript: { vi: 'Thiết kế kiểu dữ liệu rõ ràng, giảm lỗi runtime và giúp codebase lớn dễ bảo trì hơn.', en: 'Designing clear types, reducing runtime errors, and making larger codebases easier to maintain.' },
  'Tailwind CSS': { vi: 'Xây dựng giao diện responsive nhanh, nhất quán và dễ mở rộng bằng utility classes.', en: 'Building responsive, consistent, and scalable interfaces efficiently with utility classes.' },
  'Ant Design': { vi: 'Triển khai nhanh giao diện quản trị và form phức tạp bằng hệ thống component hoàn chỉnh.', en: 'Rapidly implementing admin interfaces and complex forms with a complete component system.' },
  'Zustand / Redux': { vi: 'Quản lý state dùng chung, luồng dữ liệu và các trạng thái bất đồng bộ có thể dự đoán.', en: 'Managing shared state, data flows, and predictable asynchronous application states.' },
  'Node.js': { vi: 'Xây dựng API và dịch vụ backend bất đồng bộ, phù hợp với ứng dụng thời gian thực.', en: 'Building asynchronous APIs and backend services suited to real-time applications.' },
  'Express.js': { vi: 'Phát triển REST API gọn nhẹ với middleware, validation và xử lý lỗi tập trung.', en: 'Developing lightweight REST APIs with middleware, validation, and centralized error handling.' },
  NestJS: { vi: 'Tổ chức backend theo module, dependency injection và kiến trúc dễ mở rộng, kiểm thử.', en: 'Structuring backends with modules, dependency injection, and scalable, testable architecture.' },
  Java: { vi: 'Xây dựng logic nghiệp vụ hướng đối tượng, an toàn kiểu dữ liệu và có khả năng mở rộng.', en: 'Building object-oriented business logic with strong typing and scalability.' },
  'Spring Boot': { vi: 'Phát triển microservice và REST API bảo mật với Spring Security, JPA và hệ sinh thái Spring.', en: 'Developing secure microservices and REST APIs with Spring Security, JPA, and the Spring ecosystem.' },
  'Spring Cloud': { vi: 'Xây dựng gateway, cấu hình và giao tiếp giữa các dịch vụ trong kiến trúc microservices.', en: 'Building gateways, configuration, and service-to-service communication for microservices.' },
  'REST API': { vi: 'Thiết kế endpoint, status code, phân trang, xác thực và tài liệu API nhất quán.', en: 'Designing consistent endpoints, status codes, pagination, authentication, and API documentation.' },
  PostgreSQL: { vi: 'Thiết kế dữ liệu quan hệ, index và truy vấn SQL tối ưu cho nghiệp vụ phức tạp.', en: 'Designing relational data, indexes, and optimized SQL queries for complex business logic.' },
  MySQL: { vi: 'Xây dựng cơ sở dữ liệu quan hệ ổn định, chuẩn hóa schema và tối ưu truy vấn.', en: 'Building reliable relational databases with normalized schemas and optimized queries.' },
  MongoDB: { vi: 'Lưu trữ dữ liệu tài liệu linh hoạt và thiết kế aggregation cho nhu cầu truy vấn thực tế.', en: 'Storing flexible document data and designing aggregations for practical query requirements.' },
  Redis: { vi: 'Tăng tốc hệ thống bằng cache, session, rate limiting và dữ liệu có thời hạn.', en: 'Accelerating systems with caching, sessions, rate limiting, and expiring data.' },
  'Apache Kafka': { vi: 'Xây dựng luồng xử lý bất đồng bộ, hướng sự kiện giữa các microservice.', en: 'Building asynchronous, event-driven processing flows between microservices.' },
  RabbitMQ: { vi: 'Tổ chức hàng đợi thông điệp để xử lý tác vụ nền ổn định và tách rời dịch vụ.', en: 'Managing message queues for reliable background jobs and decoupled services.' },
  'Prisma ORM': { vi: 'Truy cập database an toàn kiểu dữ liệu, quản lý migration và quan hệ dữ liệu rõ ràng.', en: 'Providing type-safe database access, migrations, and clear data relationships.' },
  'JPA / Hibernate': { vi: 'Ánh xạ entity và quan hệ trong Java, quản lý transaction và tối ưu truy vấn ORM.', en: 'Mapping Java entities and relationships while managing transactions and ORM query performance.' },
  'Git & GitHub': { vi: 'Quản lý phiên bản, branch, pull request và phối hợp review code trong nhóm.', en: 'Managing versions, branches, pull requests, and collaborative code review workflows.' },
  Docker: { vi: 'Đóng gói ứng dụng và dependency thành môi trường nhất quán từ development đến production.', en: 'Packaging applications and dependencies into consistent development and production environments.' },
  'GitHub Actions (CI/CD)': { vi: 'Tự động hóa kiểm tra, build và triển khai ứng dụng sau mỗi thay đổi mã nguồn.', en: 'Automating tests, builds, and deployments after source-code changes.' },
  'Postman & Swagger': { vi: 'Kiểm thử endpoint và cung cấp tài liệu API rõ ràng cho frontend hoặc bên tích hợp.', en: 'Testing endpoints and providing clear API documentation for frontend and integration teams.' },
  Playwright: { vi: 'Kiểm thử end-to-end luồng người dùng thật trên nhiều trình duyệt một cách tự động.', en: 'Automating end-to-end tests for real user flows across multiple browsers.' },
  'Nylas API': { vi: 'Kết nối hộp thư, đồng bộ email và xử lý webhook theo thời gian thực.', en: 'Connecting mailboxes, synchronizing email, and processing real-time webhooks.' },
  'Gemini API': { vi: 'Tích hợp AI để phân tích, tóm tắt và gợi ý nội dung theo ngữ cảnh.', en: 'Integrating AI for contextual analysis, summarization, and content suggestions.' },
  'Vercel, Render, Supabase': { vi: 'Triển khai frontend, backend và database trên các nền tảng cloud hiện đại.', en: 'Deploying frontends, backends, and databases across modern cloud platforms.' },
};

const getSkillIconUrl = (name: string) =>
  name === 'Ant Design'
    ? 'https://cdn.simpleicons.org/antdesign/1677FF'
    : name === 'Gemini API'
      ? 'https://cdn.simpleicons.org/googlegemini/8E75B2'
      : `https://skillicons.dev/icons?i=${SKILL_ICON_SLUGS[name] ?? 'codepen'}`;

interface SkillPanelProps {
  category: SkillCategory;
  index: number;
}

const SkillPanel: React.FC<SkillPanelProps> = ({ category, index }) => {
  const PANEL_WIDTH = 760;
  const PANEL_HEIGHT = 520;
  const { language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLElement>(null);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [panelScale, setPanelScale] = useState(1);
  const [lastSkill, setLastSkill] = useState(category.skills[0]?.name ?? '');
  const activationFrame = useRef<number | null>(null);
  const displaySkill = category.skills.find((skill) => skill.name === lastSkill) ?? category.skills[0];
  const selectedIndex = category.skills.findIndex((skill) => skill.name === activeSkill);
  const displayIndex = category.skills.findIndex((skill) => skill.name === displaySkill?.name);
  const description = displaySkill ? SKILL_DESCRIPTIONS[displaySkill.name]?.[language] : '';
  const isDetailVisible = activeSkill !== null;

  const activateSkill = (skillName: string) => {
    if (activationFrame.current !== null) window.cancelAnimationFrame(activationFrame.current);
    setActiveSkill(null);
    setLastSkill(skillName);
    activationFrame.current = window.requestAnimationFrame(() => {
      setActiveSkill(skillName);
      activationFrame.current = null;
    });
  };

  const resetSkill = () => {
    if (activationFrame.current !== null) window.cancelAnimationFrame(activationFrame.current);
    activationFrame.current = null;
    setActiveSkill(null);
  };

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const updateScale = () => setPanelScale(Math.min(panel.clientWidth / PANEL_WIDTH, 1));
    updateScale();

    const observer = new ResizeObserver(updateScale);
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.article
      ref={panelRef}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseLeave={resetSkill}
      style={{ height: PANEL_HEIGHT * panelScale }}
      className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40"
    >
      {/* Desktop: category node connected to each skill row. */}
      <div
        className="relative block"
        style={{
          width: PANEL_WIDTH,
          height: PANEL_HEIGHT,
          transform: `scale(${panelScale})`,
          transformOrigin: 'top left',
        }}
      >
        <svg
          viewBox="0 0 1000 520"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id={`connector-${index}`} x1="1" y1="0" x2="0" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
            <marker id={`arrow-${index}`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#64748b" />
            </marker>
            <marker id={`arrow-active-${index}`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#3b82f6" />
            </marker>
          </defs>
          {category.skills.map((skill, skillIndex) => {
            const rowY = 84 + skillIndex * 70;
            const isActive = skillIndex === selectedIndex;
            return (
              <motion.path
                key={skill.name}
                d={`M 280 260 C 315 260, 325 ${rowY}, 365 ${rowY}`}
                animate={{
                  opacity: activeSkill ? 0 : 0.5,
                }}
                fill="none"
                stroke={isActive ? `url(#connector-${index})` : 'currentColor'}
                strokeWidth={isActive ? 2.5 : 1.25}
                markerEnd={activeSkill ? undefined : `url(#${isActive ? `arrow-active-${index}` : `arrow-${index}`})`}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{
                  pathLength: { duration: 0.55, delay: skillIndex * 0.06 },
                  opacity: { duration: activeSkill ? 0 : 0.28 },
                }}
                className="text-slate-400 dark:text-slate-600"
              />
            );
          })}
        </svg>

        {displaySkill && (
          <motion.img
            src={getSkillIconUrl(displaySkill.name)}
            alt=""
            initial={false}
            animate={isDetailVisible ? {
              left: '16%',
              top: 225,
              scale: 1,
              opacity: 1,
            } : {
              left: '40.5%',
              top: 84 + Math.max(displayIndex, 0) * 70,
              scale: 0.45,
              opacity: 0,
            }}
            transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              zIndex: 30,
              pointerEvents: 'none',
              width: 80,
              height: 80,
              translate: '-50% -50%',
            }}
            className="object-contain drop-shadow-xl"
          />
        )}

        <div
          style={{ left: '4%', top: 260, width: '24%', height: 184, translate: '0 -50%' }}
          className="absolute z-20 flex items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center shadow-md dark:border-slate-700 dark:bg-slate-950"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_65%)]" />
          <div
            style={{ opacity: isDetailVisible ? 0 : 1, visibility: isDetailVisible ? 'hidden' : 'visible', zIndex: isDetailVisible ? 0 : 2 }}
            className="absolute inset-0 flex flex-col items-center justify-center p-6 transition-opacity duration-300"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">0{index + 1} / 04</span>
            <h3 className="mt-3 font-heading text-2xl font-bold leading-tight text-slate-900 dark:text-white">{category.title[language]}</h3>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{category.skills.length} technologies</p>
          </div>
          <div
            style={{ opacity: isDetailVisible ? 1 : 0, visibility: isDetailVisible ? 'visible' : 'hidden', zIndex: isDetailVisible ? 2 : 0 }}
            className="absolute inset-0 flex items-end justify-center p-6 pb-7 transition-opacity duration-300"
          >
            <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">{displaySkill?.name}</h3>
          </div>
        </div>

        <div style={{ left: '36.5%', right: '4%', top: 0, height: 520 }} className="absolute z-10">
          <div
            style={{ position: 'absolute', inset: 0, opacity: isDetailVisible ? 0 : 1, visibility: isDetailVisible ? 'hidden' : 'visible', zIndex: isDetailVisible ? 0 : 2, pointerEvents: isDetailVisible ? 'none' : 'auto' }}
            className="transition-opacity duration-300"
          >
            {category.skills.map((skill, skillIndex) => (
              <button
                type="button"
                key={skill.name}
                onMouseEnter={() => activateSkill(skill.name)}
                onFocus={() => activateSkill(skill.name)}
                style={{ position: 'absolute', left: 0, right: 0, top: 55 + skillIndex * 70, height: 58 }}
                className="flex items-center gap-5 rounded-xl border border-slate-200 bg-white px-5 text-left shadow-sm transition-[border-color,box-shadow,background-color] hover:border-blue-300 hover:bg-blue-50/40 hover:shadow-md focus-visible:border-blue-400 focus-visible:outline-none dark:border-slate-700 dark:bg-slate-800 dark:hover:border-blue-500 dark:hover:bg-blue-500/5"
              >
                <img src={getSkillIconUrl(skill.name)} alt="" loading="lazy" className="h-9 w-9 shrink-0 object-contain" />
                <span className="flex-1 font-body text-sm font-semibold text-slate-700 dark:text-slate-200">{skill.name}</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </button>
            ))}
          </div>

          <div
            style={{ position: 'absolute', left: 0, right: 0, top: 70, height: 380, opacity: isDetailVisible ? 1 : 0, visibility: isDetailVisible ? 'visible' : 'hidden', zIndex: isDetailVisible ? 2 : 0, pointerEvents: isDetailVisible ? 'auto' : 'none' }}
            className="flex items-center rounded-2xl border border-blue-200 bg-blue-50/70 p-8 shadow-sm transition-opacity duration-300 dark:border-blue-500/25 dark:bg-blue-500/5"
          >
            <p className="max-w-2xl font-body text-base leading-8 text-slate-600 dark:text-slate-300">{description}</p>
          </div>
        </div>
      </div>

    </motion.article>
  );
};

export const Skills: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section id="skills" className="border-b border-slate-200/80 bg-white py-16 md:py-20 lg:py-24 dark:border-slate-800 dark:bg-slate-950/60">
      <Container>
        <SectionHeading
          label="TECHNICAL PROFICIENCY"
          title={language === 'vi' ? 'Kỹ Năng & Công Nghệ' : 'Skills & Technologies'}
          description={
            language === 'vi'
              ? 'Di chuột qua từng công nghệ để khám phá cách tôi ứng dụng chúng trong các sản phẩm thực tế.'
              : 'Hover over each technology to explore how I apply it in real-world products.'
          }
          className="mb-10 md:mb-12"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PORTFOLIO_DATA.skillCategories.map((category, index) => (
            <SkillPanel key={category.title.en} category={category} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
};
