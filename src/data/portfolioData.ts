export interface Project {
  id: string;
  title: string;
  category: "Fullstack" | "Frontend" | "Backend";
  description: {
    vi: string;
    en: string;
  };
  problem: {
    vi: string;
    en: string;
  };
  role: {
    vi: string;
    en: string;
  };
  features: {
    vi: string[];
    en: string[];
  };
  challenges: {
    vi: string;
    en: string;
  };
  techStack: string[];
  githubUrl: string;
  demoUrl: string;
  videoUrl?: string;
  image: string;
  status: {
    vi: string;
    en: string;
  };
  featured: boolean;
}

export interface SkillCategory {
  title: {
    vi: string;
    en: string;
  };
  iconName: string;
  featured?: boolean;
  skills: { name: string; level?: string; icon?: string }[];
}

export interface ExperienceItem {
  company: {
    vi: string;
    en: string;
  };
  role: {
    vi: string;
    en: string;
  };
  period: string;
  type: {
    vi: string;
    en: string;
  };
  responsibilities: {
    vi: string[];
    en: string[];
  };
  techStack: string[];
  achievements: {
    vi: string[];
    en: string[];
  };
}

export interface EducationItem {
  institution: {
    vi: string;
    en: string;
  };
  degree: {
    vi: string;
    en: string;
  };
  period: string;
  gpa?: string;
  courses: {
    vi: string[];
    en: string[];
  };
}

export interface CertificateItem {
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  badge: string;
}

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: {
      vi: "Trần Văn Cường",
      en: "Tran Van Cưong",
    },
    title: {
      vi: "Fullstack/Backend Developer",
      en: "Fullstack/Backend Developer",
    },
    location: {
      vi: "Hà Nội, Việt Nam",
      en: "Hanoi, Vietnam",
    },
    email: "cuongtran0413@gmail.com",
    phone: "+84 366 474 756",
    github: "https://github.com/tcuong24",
    linkedin: "https://linkedin.com",
    status: {
      vi: "Sẵn sàng nhận vị trí Fresher/Backend",
      en: "Open for Fresher Fullstack/Backend Developer Roles",
    },
    shortBio: {
      vi: "Tôi là sinh viên vừa tốt nghiệp ngành CNTT, đam mê phát triển ứng dụng web Fullstack với React, Next.js, Node.js và Java Spring Boot. Tôi yêu thích việc xây dựng sản phẩm với giao diện người dùng đẹp mắt, kiến trúc sạch sẽ và khả năng mở rộng cao.",
      en: "I am a recent graduate in Information Technology, passionate about developing fullstack web applications with React, Next.js, Node.js, and Java Spring Boot. I love building products with rich UI/UX, clean architecture, and high scalability.",
    },
    stats: [
      { number: "4", label: { vi: "Dự án thực tế", en: "Core Projects" } },
      { number: "800", label: { vi: "Điểm TOEIC", en: "TOEIC Score" } },
      { number: "100%", label: { vi: "Đam mê học hỏi", en: "Commitment" } },
    ],
  },
  aboutMe: {
    vi: `Tôi là sinh viên vừa tốt nghiệp chuyên ngành CNTT tại Trường Đại học Công nghiệp Hà Nội (HAUI). Với nền tảng kiến thức vững chắc về cả Frontend (React, Next.js, TypeScript) và Backend (Node.js/Express, NestJS, Java Spring Boot), tôi luôn đặt chất lượng sản phẩm lên hàng đầu.

Định hướng nghề nghiệp của tôi là trở thành một Fullstack Developer chuyên nghiệp, có khả năng làm chủ cả giao diện người dùng tinh tế lẫn hệ thống xử lý phía server hiệu năng cao, bảo mật. Tôi rất hào hứng được cống hiến và học hỏi trong môi trường làm việc thực tế năng động.`,
    en: `I am a senior Information Technology student at Hanoi University of Industry (HAUI). Armed with a solid foundation in both Frontend (React, Next.js, TypeScript) and Backend (Node.js/Express, NestJS, Java Spring Boot), I prioritize product quality and user experience above all.

My goal is to advance as a professional Fullstack Developer capable of mastering responsive, accessible UI applications alongside scalable, secure server architectures. I am eager to learn, contribute, and grow within dynamic production teams.`,
    highlights: [
      {
        vi: "Kiến trúc code rõ ràng & dễ bảo trì",
        en: "Clean & Maintainable Code Architecture",
      },
      {
        vi: "Tư duy giải quyết vấn đề linh hoạt",
        en: "Agile Problem-Solving Mindset",
      },
      {
        vi: "Tối ưu hiệu năng UI & RESTful APIs",
        en: "UI Performance & API Optimization",
      },
      {
        vi: "Đã sẵn sàng làm việc Full-time",
        en: "Ready for Immediate Full-time Work",
      },
    ],
  },
  skillCategories: [
    {
      title: { vi: "Frontend Development", en: "Frontend Development" },
      iconName: "Layout",
      featured: true,
      skills: [
        { name: "ReactJS" },
        { name: "Next.js" },
        { name: "TypeScript" },
        { name: "Tailwind CSS" },
        { name: "Ant Design" },
        { name: "Zustand / Redux" },
      ],
    },
    {
      title: { vi: "Backend Development", en: "Backend Development" },
      iconName: "Server",
      featured: true,
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "NestJS" },
        { name: "Java" },
        { name: "Spring Boot" },
      ],
    },
    {
      title: { vi: "Cơ sở dữ liệu & Messaging", en: "Database & Messaging" },
      iconName: "Database",
      featured: true,
      skills: [
        { name: "PostgreSQL" },
        { name: "MongoDB" },
        { name: "Redis" },
        { name: "Apache Kafka" },
        { name: "RabbitMQ" },
      ],
    },
    {
      title: { vi: "DevOps & Tools", en: "DevOps & Tools" },
      iconName: "Wrench",
      featured: true,
      skills: [
        { name: "Git & GitHub" },
        { name: "Docker" },
        { name: "Postman & Swagger" },
        { name: "Playwright" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "design-system-analyzer",
      title: "Automated Design System Analyzer",
      category: "Backend",
      image: "/project-design-system-analyzer.png",
      featured: true,
      description: {
        vi: "Nền tảng tự động quét website, phân tích design system và phát hiện các điểm thiếu nhất quán về màu sắc, typography, spacing, component và accessibility.",
        en: "A platform that automatically scans websites, analyzes their design systems, and detects inconsistencies in color, typography, spacing, components, and accessibility.",
      },
      problem: {
        vi: "Việc kiểm tra thủ công tính nhất quán của giao diện trên nhiều trang tốn thời gian, khó mở rộng và dễ bỏ sót các lỗi thiết kế hoặc accessibility.",
        en: "Manually auditing UI consistency across many pages is time-consuming, difficult to scale, and prone to missing design or accessibility issues.",
      },
      role: {
        vi: "Backend Developer",
        en: "Backend Developer",
      },
      features: {
        vi: [
          "Tự động thu thập và phân tích giao diện website bằng Playwright",
          "Trích xuất màu sắc, typography, spacing và UI component thành design tokens",
          "Phát hiện các điểm không nhất quán và lỗi accessibility trên nhiều trang",
          "Xử lý tác vụ phân tích nền bất đồng bộ bằng RabbitMQ",
          "Dashboard trực quan hóa điểm chất lượng và báo cáo vấn đề theo nhóm",
        ],
        en: [
          "Automated website crawling and UI analysis with Playwright",
          "Extraction of colors, typography, spacing, and components into design tokens",
          "Detection of cross-page inconsistencies and accessibility issues",
          "Asynchronous background analysis jobs powered by RabbitMQ",
          "Dashboard visualizing quality scores and categorized audit findings",
        ],
      },
      challenges: {
        vi: "Chuẩn hóa dữ liệu giao diện thu thập từ nhiều cấu trúc DOM khác nhau và điều phối pipeline phân tích đa ngôn ngữ ổn định qua hàng đợi thông điệp.",
        en: "Normalizing UI data from diverse DOM structures and reliably orchestrating a polyglot analysis pipeline through message queues.",
      },
      techStack: [
        "Java",
        "Spring Boot",
        "React",
        "TypeScript",
        "Playwright",
        "Node.js",
        "Python",
        "MongoDB",
        "RabbitMQ",
        "Docker",
      ],
      githubUrl: "https://github.com/tcuong24",
      demoUrl: "https://ui-maker-five.vercel.app",
      status: {
        vi: "Đã hoàn thành (Live Demo)",
        en: "Completed (Live Demo)",
      },
    },
    {
      id: "cv-builder",
      title: "Online CV Builder Platform",
      category: "Fullstack",
      image: "/project-cv-builder.png",
      featured: true,
      description: {
        vi: "Nền tảng tạo CV trực tuyến tích hợp Google Gemini AI để tự động phân tích dữ liệu người dùng, gợi ý nội dung chuyên nghiệp và xuất PDF chất lượng cao.",
        en: "An online CV builder integrating Google Gemini AI to analyze user data, suggest professional content, and export high-fidelity PDF resumes.",
      },
      problem: {
        vi: "Nhiều lập trình viên và sinh viên gặp khó khăn trong việc trình bày CV chuẩn mực, bố cục kéo thả bất tiện trên web và mất thời gian viết mô tả công việc thu hút nhà tuyển dụng.",
        en: "Many applicants struggle with designing well-structured resumes, managing interactive drag-and-drop layouts on web browsers, and crafting compelling professional copy.",
      },
      role: {
        vi: "Fullstack Developer (Dự án cá nhân hoàn chỉnh)",
        en: "Fullstack Developer (Solo Personal Project)",
      },
      features: {
        vi: [
          "Trình kéo thả sắp xếp các phần nội dung CV (Kinh nghiệm, Kỹ năng, Học vấn)",
          "Xem trước trực tiếp theo thời gian thực (Live Preview split view)",
          "Tích hợp Google Gemini AI để phân tích dữ liệu và gợi ý nội dung CV chuyên nghiệp",
          "Xuất file PDF nguyên bản từ HTML/CSS giữ nguyên font và format",
          "Lưu bản nháp tự động và quản lý nhiều mẫu CV",
        ],
        en: [
          "Drag-and-drop section reordering (Experience, Skills, Education)",
          "Real-time split-screen live preview with instant updates",
          "AI assistance for generating industry-tailored job descriptions",
          "Pixel-perfect PDF export preserving fonts and layout spacing",
          "Auto-saving drafts with multi-resume template support",
        ],
      },
      challenges: {
        vi: "Thách thức lớn nhất là đảm bảo file PDF xuất ra hoàn toàn trùng khớp 100% với giao diện trên trình duyệt web và tối ưu trải nghiệm kéo thả mượt mà không bị giật lag trên React.",
        en: "Ensuring rendered PDF documents match web layout previews with 100% fidelity while maintaining silky smooth 60fps drag-and-drop interactions in React state.",
      },
      techStack: ["Next.js", "NestJS", "PostgreSQL", "Prisma ORM", "JWT", "Puppeteer"],
      githubUrl: "https://github.com",
      demoUrl: "https://cvvision.netlify.app",
      status: {
        vi: "Đã hoàn thành (Live Demo)",
        en: "Completed (Live Demo)",
      },
    },
    {
      id: "task-management",
      title: "Task Management",
      category: "Fullstack",
      image: "/project-task-management.png",
      featured: true,
      // videoUrl:"https://www.youtube.com/watch?v=7Ult9_YkQCY",
      description: {
        vi: "Không gian quản lý công việc đa chế độ xem với Kanban kéo thả, Calendar, List, cộng tác thời gian thực và phân quyền RBAC dùng chung trong monorepo.",
        en: "A multi-view task workspace with drag-and-drop Kanban, Calendar, List, real-time collaboration, and shared RBAC packages in a monorepo.",
      },
      problem: {
        vi: "Cần giải pháp quản lý tiến độ dự án minh bạch cho nhóm làm việc nhỏ, cho phép phân chia vai trò rõ ràng giữa OWNER, ADMIN, MEMBER và GUEST.",
        en: "Teams require a transparent task tracking tool offering structured role permissions across Organization, Project, and Task levels.",
      },
      role: {
        vi: "Fullstack Developer",
        en: "Fullstack Developer",
      },
      features: {
        vi: [
          "Quản lý công việc bằng Kanban kéo thả, Calendar và List view",
          "Phân quyền chi tiết (RBAC): OWNER, ADMIN, MEMBER, GUEST",
          "Xác thực người dùng JWT + Refresh Token, bảo mật OWASP",
          "Dashboard thống kê biểu đồ tiến độ hoàn thành và công việc trễ hạn",
          "Đồng bộ trạng thái, member presence, activity log và thông báo tức thời bằng Socket.io",
        ],
        en: [
          "Drag-and-drop Kanban, Calendar, and List views for workspace tasks",
          "Fine-grained Role-Based Access Control (OWNER, ADMIN, MEMBER, GUEST)",
          "JWT authentication with secure Refresh Token rotators",
          "Analytics dashboard visualizing project velocity and overdue metrics",
          "Socket.io-powered task updates, member presence, activity logs, and notifications",
        ],
      },
      challenges: {
        vi: "Xử lý bài toán phân quyền phức tạp theo nhiều cấp bậc (Organization -> Project -> Task) và tối ưu truy vấn SQL kết hợp phân trang dữ liệu khi dự án có hàng nghìn công việc.",
        en: "Designing multi-level RBAC policy checks and optimizing complex PostgreSQL queries with indexes for large dataset pagination.",
      },
      techStack: ["Next.js", "React 19", "TypeScript", "Express.js", "PostgreSQL", "Prisma ORM", "Socket.io", "Tailwind CSS", "Turborepo"],
      githubUrl: "https://github.com",
      demoUrl: "https://ui-maker-five.vercel.app",
      status: {
        vi: "Đã hoàn thành",
        en: "Completed",
      },
    },
    {
      id: "emailflow-ai",
      title: "Online EmailFlow AI Website",
      category: "Fullstack",
      image: "/project-email-flow.png",
      featured: true,
      description: {
        vi: "Nền tảng quản lý email thông minh theo kiến trúc microservices hướng sự kiện, kết nối trực tiếp hộp thư thực (Gmail, Outlook) qua Nylas API, phân tích email tự động bằng Google Gemini và đẩy kết quả real-time qua WebSocket tới dashboard.",
        en: "An intelligent, event-driven email management platform built on a microservices architecture. Connects to real mailboxes (Gmail, Outlook) via Nylas API, runs AI-powered email analysis with Google Gemini, and delivers real-time insights through WebSocket-driven dashboards.",
      },
      problem: {
        vi: "Người dùng tốn nhiều thời gian phân loại email thủ công, dễ bỏ sót thư quan trọng giữa hàng trăm email quảng cáo/spam, và thiếu công cụ tổng hợp hành động cần làm (action items) hay gợi ý phản hồi nhanh từ nội dung email.",
        en: "Users waste significant time manually sorting through cluttered inboxes, risk missing critical emails buried under promotions and spam, and lack tools that automatically extract actionable tasks or suggest smart replies from email content.",
      },
      role: {
        vi: "Fullstack Developer (Dự án cá nhân hoàn chỉnh)",
        en: "Fullstack Developer (Solo Personal Project)",
      },
      challenges: {
        vi: "Thiết kế luồng xử lý bất đồng bộ đáng tin cậy giữa các microservice, tối ưu chi phí phân tích AI và đồng bộ kết quả theo thời gian thực mà không làm chậm trải nghiệm người dùng.",
        en: "Designing reliable asynchronous workflows across microservices, optimizing AI analysis costs, and synchronizing results in real time without slowing down the user experience.",
      },
      features: {
        vi: [
          "Đồng bộ email real-time từ hộp thư thật (Gmail, Outlook) thông qua Nylas API v3 OAuth & Webhooks",
          "Phân tích email tự động bằng Google Gemini: phân loại nhãn (Spam/Urgent/Important/Normal), tóm tắt nội dung, phân tích cảm xúc và trích xuất action items có deadline",
          "Kiến trúc Event-Driven với Apache Kafka (KRaft) tách rời luồng xử lý AI khỏi luồng phản hồi client, hỗ trợ xử lý hàng loạt (batch processing) tối ưu token",
          "Cập nhật real-time qua WebSocket (STOMP/SockJS) — kết quả phân tích AI được đẩy trực tiếp tới frontend không cần refresh",
          "Gợi ý 3 câu trả lời thông minh (Smart Reply Drafts) dựa trên ngữ cảnh hội thoại email và ngành nghề",
          "Tự động tạo Task từ email có hành động cần làm, quản lý bằng Kanban Board với bộ lọc ưu tiên/deadline",
          "Soạn & gửi email trực tiếp với hỗ trợ đính kèm file, lên lịch gửi và trả lời trong luồng hội thoại",
          "Dashboard thống kê tổng quan: biểu đồ khối lượng email, phân bố nhãn phân loại và xu hướng sentiment theo thời gian",
        ],
        en: [
          "Real-time email sync from actual mailboxes (Gmail, Outlook) via Nylas API v3 OAuth & Webhooks",
          "Automated AI email analysis with Google Gemini: label classification (Spam/Urgent/Important/Normal), content summarization, sentiment analysis, and action item extraction with deadlines",
          "Event-driven architecture using Apache Kafka (KRaft mode) to decouple AI processing from client response threads, with optimized batch processing to minimize token usage",
          "Real-time updates via WebSocket (STOMP/SockJS) — AI analysis results are pushed directly to the frontend without manual refresh",
          "Smart Reply Drafts: 3 AI-generated response suggestions based on full conversation thread context",
          "Automatic Task creation from actionable emails, managed via a Kanban Board with priority and deadline filters",
          "Compose and send emails directly with file attachments, scheduling, and in-thread reply support",
          "Analytics Dashboard with charts for email volume, label distribution, and sentiment trends over time",
        ],
      },
      techStack: ["Spring Boot", "Spring Cloud", "PostgreSQL", "React", "Nylas API", "WebSocket", "Docker"],
      architecture: {
        vi: "Kiến trúc Microservices gồm 5 service: Gateway Service (API routing + Rate Limiting bằng Redis), User Service (đăng ký/đăng nhập + JWT), Email Service (tích hợp Nylas + WebSocket server + CRUD email), Analytics Service (tổng hợp metrics), AI Service (Python worker xử lý Gemini). Giao tiếp bất đồng bộ giữa Email Service ↔ AI Service qua Apache Kafka với 2 topic: email.received và ai.result.",
        en: "Microservices architecture with 5 services: Gateway Service (API routing + Redis rate limiting), User Service (auth + JWT), Email Service (Nylas integration + WebSocket server + email CRUD), Analytics Service (metrics aggregation), AI Service (Python Gemini worker). Asynchronous communication between Email Service ↔ AI Service via Apache Kafka with two topics: email.received and ai.result.",
      },
      highlights: {
        vi: [
          "Hệ thống fallback đa model Gemini (pool 4 model) tự động chuyển đổi khi hết quota hoặc model lỗi",
          "Rule-based pre-classification lọc spam bằng regex trước khi gọi AI, tiết kiệm token và giảm latency",
          "Batch processing gom lô email (tối đa 15 email/lần gọi Gemini) + lọc trùng luồng hội thoại (thread deduplication) tối ưu chi phí API",
          "Structured Output (Pydantic schema) đảm bảo Gemini trả về JSON có cấu trúc chặt chẽ, không cần parse thủ công",
          "Confidence threshold: tự động hạ cấp nhãn về NORMAL nếu AI phân loại với độ tin cậy < 0.7",
          "Rate Limiting tại API Gateway bằng Redis bảo vệ hệ thống khỏi lạm dụng",
        ],
        en: [
          "Multi-model Gemini fallback pool (4 models) with automatic failover on quota exhaustion or model errors",
          "Rule-based pre-classification filters spam via regex before invoking AI, saving tokens and reducing latency",
          "Batch processing (up to 15 emails per Gemini call) + thread deduplication to optimize API cost",
          "Structured Output via Pydantic schema ensures Gemini returns strictly-typed JSON without manual parsing",
          "Confidence threshold: automatically downgrades labels to NORMAL if AI confidence is below 0.7",
          "Redis-backed Rate Limiting at the API Gateway to protect the system from abuse",
        ],
      },
      githubUrl: "https://github.com",
      demoUrl: "https://email-assistant-orcin-eta.vercel.app/inbox",
      status: {
        vi: "Đã hoàn thành",
        en: "Completed",
      },
    },
  ] as Project[],

  experiences: [
    {
      company: {
        vi: "Công ty TNHH Unikgate",
        en: "Unikgate Co., Ltd.",
      },
      role: {
        vi: "Intern Frontend Developer",
        en: "Intern Frontend Developer",
      },
      period: "T2/2025 – T10/2025",
      type: {
        vi: "Thực tập sinh",
        en: "Internship",
      },
      responsibilities: {
        vi: [
          "Tham gia phát triển giao diện người dùng cho các dự án web thực tế của khách hàng và dự án cá nhân.",
          "Xây dựng các tính năng tương tác, tối ưu trải nghiệm người dùng và đảm bảo responsive trên nhiều thiết bị. ",
        ],
        en: [
          "Contributed to frontend development of client web applications and personal portfolio projects.",
          "Implemented interactive features and optimized user experience across multiple devices.",
        ],
      },
      techStack: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
      achievements: {
        vi: [
          "Đã xây dựng thành công ứng dụng thực tế, triển khai trực tiếp trên môi trường production.",
        ],
        en: [
          "Successfully built and deployed a production-ready web application for real-world use.",
        ],
      },
    },
    {
      company: {
        vi: "Công ty TNHH Protean Studio (Protean Studio Co., Ltd.)",
        en: "Protean Studio Co., Ltd.",
      },
      role: {
        vi: "Fullstack Developer Intern",
        en: "Fullstack Developer Intern",
      },
      period: "11/2025 – 05/2026",
      type: {
        vi: "Thực tập sinh",
        en: "Internship",
      },
      responsibilities: {
        vi: [
          "Phát triển và bảo trì các màn hình giao diện người dùng trang prep4u.com.vn",
          "Xây dựng và tích hợp  RESTful APIs từ backend team, xử lý state quản lý form và giao diện responsive.",
          "Tối ưu thời gian tải trang bằng cách code-splitting và lazy loading.",
          "Tham gia làm việc theo mô hình Agile/Scrum, review code nghiêm ngặt theo chuẩn Git Flow.",
        ],
        en: [
          "Developed and maintained user-facing pages for prep4u.com.vn.",
          "Built and integrated over 20+ RESTful APIs, managing client state and form validations.",
          "Improved Lighthouse performance through code-splitting and dynamic imports.",
          "Collaborated in Agile/Scrum sprints and participated in code reviews adhering to Git Flow principles.",
        ],
      },
      techStack: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Redux Toolkit",
        "Git Flow",
      ],
      achievements: {
        vi: [
          "Được đánh giá Xuất sắc trong kỳ thực tập nhờ hoàn thành 100% công việc đúng deadline.",
          "Đề xuất tái cấu trúc component library dùng chung giúp giảm 30% thời gian code UI cho team.",
        ],
        en: [
          "Received Outstanding Intern evaluation for delivering 100% assigned sprint tasks on time.",
          "Proposed a shared UI component structure that reduced team UI development time by 30%.",
        ],
      },
    },
  ] as ExperienceItem[],

  education: [
    {
      institution: {
        vi: "Trường Đại học Công nghiệp Hà Nội (HAUI)",
        en: "Hanoi University of Industry (HAUI)",
      },
      degree: {
        vi: "Cử nhân Công nghệ Thông tin",
        en: "Bachelor of Information Technology",
      },
      period: "2022 – 2026",
      gpa: "2.9 / 4.0",
      courses: {
        vi: [
          "Cấu trúc dữ liệu & Thuật toán",
          "Lập trình Hướng đối tượng (Java/C++)",
          "Hệ quản trị Cơ sở dữ liệu (SQL)",
          "Phân tích & Thiết kế Hệ thống",
          "Lập trình Web nâng cao",
          "Mạng máy tính & Bảo mật",
        ],
        en: [
          "Data Structures & Algorithms",
          "Object-Oriented Programming (Java/C++)",
          "Database Management Systems (SQL)",
          "System Analysis & Software Design",
          "Advanced Web Engineering",
          "Computer Networks & Security",
        ],
      },
    },
  ] as EducationItem[],

  certificates: [
    {
      title: "TOEIC Listening & Reading 800",
      issuer: "ETS Global",
      issueDate: "2028",
      badge: "Foreign Language",
    },
  ] as CertificateItem[],
};
