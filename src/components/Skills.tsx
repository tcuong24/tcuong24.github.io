import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import type { SkillCategory } from '../data/portfolioData';
import { useLanguage } from '../context/useLanguage';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';

const SKILL_ICON_SLUGS: Record<string, string> = {
  TypeScript: 'ts',
  JavaScript: 'js',
  'JavaScript (ES6+)': 'js',
  Java: 'java',
  HTML5: 'html',
  CSS3: 'css',
  'HTML5 & CSS3': 'html',
  'React.js': 'react',
  ReactJS: 'react',
  'Next.js': 'nextjs',
  'Node.js': 'nodejs',
  NestJS: 'nestjs',
  'Spring Boot': 'spring',
  'Spring Cloud': 'spring',
  Jest: 'jest',
  Playwright: 'playwright',
  SonarQube: 'sonarqube',
  PostgreSQL: 'postgres',
  MySQL: 'mysql',
  MongoDB: 'mongodb',
  Redis: 'redis',
  'Socket.io': 'socketio',
  'AWS EC2': 'aws',
  Docker: 'docker',
  Linux: 'linux',
  Nginx: 'nginx',
  Git: 'git',
  'Git & GitHub': 'github',
  'GitHub Actions (CI/CD)': 'githubactions',
  Postman: 'postman',
  'Postman & Swagger': 'postman',
  'Gemini API': 'ai',
  'Prisma ORM': 'prisma',
  JUnit: 'java',
};

const SKILL_DESCRIPTIONS: Record<string, { vi: string; en: string }> = {
  TypeScript: { vi: 'Thiết kế kiểu dữ liệu chặt chẽ, giảm lỗi runtime và bảo trì codebase lớn hiệu quả.', en: 'Strong typing, runtime error reduction, and scalable codebase maintenance.' },
  JavaScript: { vi: 'Lập trình JavaScript hiện đại (ES6+), xử lý bất đồng bộ Async/Await và Event Loop.', en: 'Modern JavaScript (ES6+), Async/Await asynchronous flows, and Event Loop mastery.' },
  'JavaScript (ES6+)': { vi: 'Lập trình JavaScript hiện đại với cú pháp ES6+, xử lý bất đồng bộ Async/Await và Event Loop.', en: 'Modern JavaScript programming with ES6+ syntax, Async/Await asynchronous flows, and Event Loop mastery.' },
  Java: { vi: 'Xây dựng logic nghiệp vụ hướng đối tượng (OOP), an toàn kiểu dữ liệu và có khả năng mở rộng cao.', en: 'Object-oriented business logic (OOP) with strong typing and high scalability.' },
  HTML5: { vi: 'Xây dựng cấu trúc web chuẩn ngữ nghĩa (semantic HTML), tối ưu SEO và tính tiếp cận (accessibility).', en: 'Semantic HTML web structures, SEO optimization, and web accessibility standards.' },
  CSS3: { vi: 'Thiết kế giao diện responsive đa màn hình, Flexbox, CSS Grid và hiệu ứng chuyển động mượt mà.', en: 'Cross-device responsive design, Flexbox, CSS Grid, and fluid micro-interactions.' },
  'HTML5 & CSS3': { vi: 'Xây dựng cấu trúc HTML ngữ nghĩa, responsive layout đa màn hình và CSS animations mượt mà.', en: 'Semantic HTML markup, cross-device responsive styling, and fluid CSS animations.' },
  'React.js': { vi: 'Xây dựng giao diện hướng component, quản lý state và tối ưu re-render cho ứng dụng tương tác cao.', en: 'Component-driven UI, state management, and render performance optimization.' },
  ReactJS: { vi: 'Xây dựng giao diện hướng component, quản lý state và tối ưu re-render cho ứng dụng tương tác cao.', en: 'Component-driven UI, state management, and render performance optimization.' },
  'Next.js': { vi: 'Phát triển ứng dụng React fullstack với App Router, SSR, tối ưu SEO và hiệu năng tải trang.', en: 'Fullstack React development with App Router, SSR, SEO, and page-load optimization.' },
  'Node.js': { vi: 'Xây dựng dịch vụ backend bất đồng bộ, RESTful API hiệu năng cao và xử lý I/O realtime.', en: 'Asynchronous backend services, high-throughput RESTful APIs, and realtime I/O.' },
  NestJS: { vi: 'Tổ chức backend theo kiến trúc module, Dependency Injection, chuẩn hóa validation và dễ kiểm thử.', en: 'Enterprise modular backend architecture, Dependency Injection, validation, and testability.' },
  'Spring Boot': { vi: 'Phát triển REST API và microservices bảo mật với Spring Security, JPA/Hibernate.', en: 'Developing secure REST APIs and microservices with Spring Security and JPA/Hibernate.' },
  'Spring Cloud': { vi: 'Xây dựng gateway, cấu hình và giao tiếp giữa các dịch vụ trong kiến trúc microservices.', en: 'Building gateways, configuration, and service-to-service communication for microservices.' },
  Jest: { vi: 'Viết Unit Test backend, mock dependencies và đảm bảo độ tin cậy của mã nguồn.', en: 'Writing backend unit tests, mocking dependencies, and ensuring code reliability.' },
  Playwright: { vi: 'Kiểm thử tự động hóa E2E toàn diện trên đa trình duyệt, mô phỏng luồng người dùng thực tế.', en: 'Automated end-to-end testing across multiple browsers, simulating real user workflows.' },
  SonarQube: { vi: 'Kiểm soát chất lượng mã nguồn tĩnh, phát hiện lỗi bảo mật, code smells và thực thi Quality Gate.', en: 'Static code quality analysis, security vulnerability detection, code smells, and Quality Gate enforcement.' },
  PostgreSQL: { vi: 'Thiết kế cơ sở dữ liệu quan hệ, đánh index và tối ưu hóa câu lệnh truy vấn phức tạp.', en: 'Relational database design, indexing, and complex SQL query optimization.' },
  MySQL: { vi: 'Quản trị cơ sở dữ liệu quan hệ, chuẩn hóa dữ liệu và tối ưu hiệu năng truy vấn.', en: 'Relational database management, data normalization, and query performance optimization.' },
  MongoDB: { vi: 'Lưu trữ dữ liệu NoSQL linh hoạt, tối ưu index và thiết kế aggregation pipeline.', en: 'Flexible NoSQL document storage, index optimization, and aggregation pipelines.' },
  Redis: { vi: 'Bộ nhớ đệm In-memory cache tốc độ cao, quản lý session và giảm tải cho cơ sở dữ liệu.', en: 'High-speed in-memory caching, session management, and database load reduction.' },
  'Socket.io': { vi: 'Giao tiếp hai chiều theo thời gian thực (real-time full-duplex) giữa client và server.', en: 'Real-time bidirectional full-duplex communication between client and server.' },
  'AWS EC2': { vi: 'Cấu hình, bảo mật và triển khai ứng dụng trên máy chủ ảo đám mây Ubuntu AWS EC2.', en: 'Provisioning, securing, and deploying applications on Ubuntu AWS EC2 cloud instances.' },
  Docker: { vi: 'Container hóa ứng dụng, xây dựng Dockerfile multi-stage và đồng bộ môi trường với Docker Compose.', en: 'Application containerization, multi-stage Dockerfiles, and Docker Compose orchestration.' },
  Linux: { vi: 'Quản trị máy chủ Linux (Ubuntu), quản lý tiến trình, cấu hình bảo mật SSH và bash scripting.', en: 'Ubuntu Linux server administration, process management, SSH security, and shell scripting.' },
  Nginx: { vi: 'Cấu hình Reverse Proxy, cân bằng tải, SSL/TLS termination và phục vụ static files hiệu năng cao.', en: 'Reverse proxy configuration, load balancing, SSL/TLS termination, and high-performance static serving.' },
  Git: { vi: 'Quản lý phiên bản mã nguồn, quy trình Git Flow, branching, merging và giải quyết conflict.', en: 'Source version control, Git Flow branching strategies, merging, and conflict resolution.' },
  'Git & GitHub': { vi: 'Quản lý phiên bản, branch, pull request và phối hợp review code trong nhóm.', en: 'Managing versions, branches, pull requests, and collaborative code review workflows.' },
  'GitHub Actions (CI/CD)': { vi: 'Xây dựng pipeline CI/CD tự động hóa linting, chạy test suite và deploy lên cloud server.', en: 'Building automated CI/CD pipelines for linting, running test suites, and cloud deployment.' },
  Postman: { vi: 'Thiết kế, kiểm thử, debug RESTful APIs và tự động hóa bộ test request.', en: 'Designing, testing, debugging RESTful APIs, and automating request collections.' },
  'Postman & Swagger': { vi: 'Kiểm thử endpoint và cung cấp tài liệu API rõ ràng cho frontend hoặc bên tích hợp.', en: 'Testing endpoints and providing clear API documentation for frontend and integration teams.' },
  'Gemini API': { vi: 'Tích hợp AI để phân tích dữ liệu, tóm tắt và đề xuất nội dung thông minh theo ngữ cảnh.', en: 'Integrating AI for data analysis, summarization, and smart contextual recommendations.' },
  'Prisma ORM': { vi: 'Truy cập database type-safe, quản lý schema migration và ánh xạ quan hệ dữ liệu rõ ràng.', en: 'Type-safe database access, schema migrations, and clean relational modeling.' },
  JUnit: { vi: 'Viết unit test cho tầng backend Java/Spring Boot, kiểm thử service logic và nâng cao độ tin cậy.', en: 'Writing backend unit tests for Java/Spring Boot, verifying service business logic.' },
};

const getSkillIconUrl = (name: string) =>
  name === 'SonarQube'
    ? 'https://cdn.simpleicons.org/sonarqube/4E9BCD'
    : name === 'Socket.io'
      ? 'https://cdn.simpleicons.org/socketdotio/010101'
      : name === 'Ant Design'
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
