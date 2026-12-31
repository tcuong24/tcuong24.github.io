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
      en: "Tran Van Cuong",
    },
    title: {
      vi: "Fresher Software Engineer | Node.js, Next.js & NestJS",
      en: "Fresher Software Engineer | Node.js, Next.js & NestJS",
    },
    location: {
      vi: "Nam Từ Liêm, Hà Nội",
      en: "Nam Tu Liem, Hanoi, Vietnam",
    },
    email: "cuongtran0413@gmail.com",
    phone: "0366474756",
    github: "https://github.com/tcuong24",
    linkedin: "https://linkedin.com/in/cuongtran0413",
    website: "https://tcuong24.me",
    web3formsAccessKey: "29fbabfc-0b14-4728-8d7e-f8dc8b69b3af",
    status: {
      vi: "Sẵn sàng nhận vị trí Fresher Software Engineer",
      en: "Open for Fresher Software Engineer Roles",
    },
    shortBio: {
      vi: "Fresher Software Engineer với kinh nghiệm thực chiến Fullstack (Node.js, NestJS, Next.js, PostgreSQL) xuyên suốt toàn bộ vòng đời SDLC — từ phân tích yêu cầu, đặc tả kỹ thuật đến lập trình, kiểm thử và triển khai. Có kỹ năng viết Unit Tests (Jest), E2E Automation Tests (Playwright) và đảm bảo chất lượng code qua SonarQube/SonarCloud Quality Gate. Thành thạo Docker containerization, AWS EC2 deployment và Agile/Scrum.",
      en: "Fresher Software Engineer with hands-on fullstack experience (Node.js, NestJS, Next.js, PostgreSQL) across the full SDLC — from requirement analysis and technical specification to coding, testing, and deployment. Skilled in writing Unit Tests (Jest), E2E Automation Tests (Playwright), and enforcing code quality via SonarQube/SonarCloud Quality Gate. Experienced in Docker containerization, AWS EC2 deployment, and Agile/Scrum workflows.",
    },
    stats: [
      { number: "4", label: { vi: "Dự án trọng điểm", en: "Core Projects" } },
      { number: "800+", label: { vi: "Điểm TOEIC (5/2026)", en: "TOEIC 800LR+" } },
      { number: "3", label: { vi: "Doanh nghiệp thực chiến", en: "Work Experiences" } },
    ],
  },
  aboutMe: {
    vi: `Fresher Software Engineer với kinh nghiệm thực chiến Fullstack (Node.js, NestJS, Next.js, PostgreSQL) xuyên suốt toàn bộ vòng đời phát triển phần mềm (SDLC) — từ phân tích yêu cầu, đặc tả kỹ thuật đến lập trình, kiểm thử và triển khai.

Có kỹ năng viết Unit Tests (Jest), E2E Automation Tests (Playwright) và kiểm soát chất lượng code nghiêm ngặt qua SonarQube/SonarCloud Quality Gate. Tự tin phối hợp với đội ngũ Product/QA, tham gia code review và tài liệu hóa giải pháp kỹ thuật. Đã có kinh nghiệm thực tế về Docker containerization, triển khai trên AWS EC2 và làm việc theo mô hình Agile/Scrum.`,
    en: `Fresher Software Engineer with hands-on fullstack experience (Node.js, NestJS, Next.js, PostgreSQL) across the full SDLC — from requirement analysis and technical specification to coding, testing, and deployment.

Skilled in writing Unit Tests (Jest), E2E Automation Tests (Playwright), and enforcing code quality via SonarQube/SonarCloud Quality Gate. Comfortable collaborating with Product/QA teams, participating in code reviews, and documenting technical solutions. Experienced in Docker containerization, AWS EC2 deployment, and Agile/Scrum workflows.`,
    highlights: [
      {
        vi: "Fullstack SDLC: Node.js, NestJS, Next.js & PostgreSQL",
        en: "Fullstack SDLC: Node.js, NestJS, Next.js & PostgreSQL",
      },
      {
        vi: "Kiểm thử tự động: Jest (Unit Test) & Playwright (E2E)",
        en: "Automated Testing: Jest (Unit Test) & Playwright (E2E)",
      },
      {
        vi: "Code Quality: SonarQube & SonarCloud Quality Gate",
        en: "Code Quality: SonarQube & SonarCloud Quality Gate",
      },
      {
        vi: "DevOps & Cloud: Docker Containerization & AWS EC2 Deployment",
        en: "DevOps & Cloud: Docker Containerization & AWS EC2 Deployment",
      },
      {
        vi: "Tiếng Anh chuyên ngành: TOEIC 800LR+ (Tháng 5/2026)",
        en: "English Proficiency: TOEIC 800LR+ (May 2026)",
      },
      {
        vi: "Quy trình Agile/Scrum, Code Review & Tài liệu kỹ thuật",
        en: "Agile/Scrum Workflows, Code Reviews & Tech Specs",
      },
    ],
  },
  skillCategories: [
    {
      title: { vi: "Ngôn ngữ & Web", en: "Languages & Web" },
      iconName: "Layout",
      featured: true,
      skills: [
        { name: "TypeScript" },
        { name: "JavaScript" },
        { name: "Java" },
        { name: "HTML5" },
        { name: "CSS3" },
      ],
    },
    {
      title: { vi: "Frameworks & Thư viện", en: "Frameworks & Libraries" },
      iconName: "Server",
      featured: true,
      skills: [
        { name: "React.js" },
        { name: "Node.js" },
        { name: "NestJS" },
        { name: "Spring Boot" },
      ],
    },
    {
      title: { vi: "Kiểm thử & Chất lượng", en: "Testing & Quality" },
      iconName: "CheckCircle",
      featured: true,
      skills: [
        { name: "Jest" },
        { name: "Playwright" },
        { name: "SonarQube" },
      ],
    },
    {
      title: { vi: "Cơ sở dữ liệu & Nhắn tin", en: "Databases & Messaging" },
      iconName: "Database",
      featured: true,
      skills: [
        { name: "PostgreSQL" },
        { name: "MySQL" },
        { name: "MongoDB" },
        { name: "Redis" },
        { name: "Socket.io" },
      ],
    },
    {
      title: { vi: "DevOps & Công cụ", en: "DevOps & Tools" },
      iconName: "Wrench",
      featured: true,
      skills: [
        { name: "AWS EC2" },
        { name: "Docker" },
        { name: "Linux" },
        { name: "Nginx" },
        { name: "Git" },
        { name: "GitHub Actions (CI/CD)" },
        { name: "Postman" },
      ],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: "cvision",
      title: "Online CV Builder Platform (CVision)",
      category: "Fullstack",
      image: "/project-cv-online.png",
      featured: true,
      description: {
        vi: "Nền tảng tạo CV trực tuyến hiện đại với trình soạn thảo realtime, trợ lý Google Gemini AI và bộ xuất PDF pixel-perfect tương thích chuẩn ATS.",
        en: "Modern online CV builder platform featuring real-time editing, Google Gemini AI assistant, and a pixel-perfect ATS-compliant PDF export engine.",
      },
      problem: {
        vi: "Ứng viên cần một công cụ tạo CV chuyên nghiệp, căn chỉnh layout trực quan, viết mô tả chuẩn ATS và đảm bảo định dạng file PDF xuất ra hoàn toàn trùng khớp với giao diện xem trước.",
        en: "Candidates require a professional CV creation tool with intuitive layout editing, ATS-optimized copywriting, and 100% PDF export fidelity matching the web preview.",
      },
      role: {
        vi: "Fullstack Developer (Kiến trúc Monorepo, Frontend Next.js 15, Backend NestJS, AI & CI/CD Pipeline)",
        en: "Fullstack Developer (Monorepo architecture, Next.js 15 frontend, NestJS backend, AI & CI/CD Pipeline)",
      },
      features: {
        vi: [
          "Fullstack Monorepo: Thiết kế kiến trúc monorepo sử dụng pnpm workspaces, tách biệt Next.js 15 frontend và NestJS backend; tích hợp PostgreSQL (Prisma ORM), Redis caching và xác thực JWT / NextAuth.js.",
          "Interactive Editor & AI Assistant: Xây dựng trình soạn thảo CV thời gian thực bằng TipTap/ProseMirror kết hợp cơ chế xem trước trực tiếp (live preview split view); tích hợp Google Gemini AI gợi ý viết thông minh, sửa ngữ pháp và chấm điểm từ khóa ATS.",
          "Export Engine: Phát triển dịch vụ tạo PDF chất lượng cao phía server bằng headless Puppeteer/Chromium, đảm bảo định dạng văn bản pixel-perfect chuẩn ATS giống hệt giao diện web.",
          "Automated Testing Suite (Jest & Playwright): Xây dựng Unit Tests backend với Jest và 14 kịch bản E2E Test tự động hóa bằng Playwright (10 user flows); áp dụng API Mocking và Test Isolation đạt tốc độ kiểm thử nhanh (~50s).",
          "CI/CD & SonarCloud Quality Gate: Thiết lập pipeline GitHub Actions CI/CD tự động kiểm định linting, test coverage và vượt qua SonarCloud Quality Gate (0 lỗi critical/code smell) trước khi build.",
          "Containerization & Cloud Deployment: Đóng gói dịch vụ bằng multi-stage Docker và tự động hóa CD deploy lên Ubuntu AWS EC2 an toàn qua SSH (Ed25519) và Docker Compose.",
        ],
        en: [
          "Fullstack Monorepo: Architected a monorepo using pnpm workspaces, separating Next.js 15 frontend and NestJS backend; integrated PostgreSQL (Prisma ORM), Redis caching, and JWT / NextAuth.js authentication.",
          "Interactive Editor & AI Assistant: Engineered a real-time CV editor using TipTap/ProseMirror with live preview synchronization; integrated Google Gemini AI to provide smart writing suggestions, grammar fixes, and ATS keyword scoring.",
          "Export Engine: Built a high-fidelity PDF generation service powered by headless Puppeteer/Chromium, ensuring pixel-perfect document rendering identical to the live web preview.",
          "Automated Testing Suite (Jest & Playwright): Developed backend Unit Tests with Jest and 14 automated Playwright E2E tests (10 user flows); applied API Mocking and Test Isolation to achieve resilient, fast test execution (~50s).",
          "CI/CD & SonarCloud Quality Gate: Built an automated GitHub Actions CI/CD pipeline validating linting, test coverage, and SonarCloud Quality Gate (zero critical vulnerabilities/code smells) before triggering builds.",
          "Containerization & Cloud Deployment: Containerized services with multi-stage Docker and automated CD deployments to Ubuntu AWS EC2 via secure SSH (Ed25519) and Docker Compose.",
        ],
      },
      challenges: {
        vi: "Đồng bộ trạng thái realtime giữa Editor và Live Preview mà không gây re-render thừa; tối ưu tài nguyên headless Chromium khi tạo PDF đồng thời; xây dựng CI/CD pipeline kiểm thử song song pass SonarCloud Quality Gate.",
        en: "Synchronizing real-time state between editor and live preview without redundant re-renders; managing headless Chromium resources during concurrent PDF exports; configuring parallel CI/CD pipeline passing SonarCloud Quality Gate.",
      },
      techStack: [
        "Next.js 15",
        "React 19",
        "NestJS",
        "TypeScript",
        "PostgreSQL",
        "Prisma ORM",
        "Redis",
        "Docker",
        "Playwright",
        "Jest",
        "SonarCloud",
        "AWS EC2",
        "GitHub Actions",
      ],
      githubUrl: "https://github.com/tcuong24/CV-Online",
      demoUrl: "",
      status: {
        vi: "Mã nguồn trên GitHub",
        en: "Source code on GitHub",
      },
    },
    {
      id: "bot-voice",
      title: "Bot Voice",
      category: "Backend",
      image: "/project-bot-voice.svg",
      featured: true,
      description: {
        vi: "Ứng dụng tạo giọng nói từ văn bản với API FastAPI, giọng Việt và giọng đa ngôn ngữ, hỗ trợ tải âm thanh và phụ đề.",
        en: "Text-to-speech app with a FastAPI backend, Vietnamese and multilingual voices, audio downloads, and subtitles.",
      },
      problem: {
        vi: "Tạo nội dung giọng đọc từ văn bản và quản lý các bản âm thanh đã tạo trong một giao diện đơn giản.",
        en: "Generate voice-over audio from text and manage previous recordings in one interface.",
      },
      role: {
        vi: "Phát triển API, tích hợp công cụ TTS và giao diện web.",
        en: "Developed the API, integrated TTS engines, and built the web interface.",
      },
      features: {
        vi: [
          "Tạo giọng nói từ văn bản với VieNeu TTS và Edge TTS.",
          "Quản lý giọng tùy chỉnh, lịch sử tạo âm thanh và tệp phụ đề SRT.",
        ],
        en: [
          "Generates speech from text with VieNeu TTS and Edge TTS.",
          "Supports custom voices, audio history, and SRT subtitle files.",
        ],
      },
      challenges: {
        vi: "Quản lý tài nguyên mô hình TTS và các tệp âm thanh được tạo trên máy chủ.",
        en: "Managing TTS model resources and generated audio files on the server.",
      },
      techStack: ["Python", "FastAPI", "VieNeu TTS", "Edge TTS", "HTML"],
      githubUrl: "https://github.com/tcuong24/bot_voice",
      demoUrl: "",
      status: { vi: "Mã nguồn trên GitHub", en: "Source code on GitHub" },
    },
    {
      id: "gene-vid-thread",
      title: "gene_vid_thread",
      category: "Fullstack",
      image: "/project-gene-vid-thread.svg",
      featured: true,
      description: {
        vi: "Pipeline biến bài viết Threads và bình luận thành video dọc có giọng đọc, timeline chỉnh sửa được và bản xem trước.",
        en: "Pipeline that turns Threads posts and comments into vertical videos with narration, an editable timeline, and a preview.",
      },
      problem: {
        vi: "Rút ngắn quy trình chuyển nội dung Threads thành video dọc, từ thu thập dữ liệu đến dựng và xuất video.",
        en: "Streamline the process of turning Threads content into vertical videos, from collection to editing and rendering.",
      },
      role: {
        vi: "Phát triển pipeline Python và giao diện cấu hình, xem trước video bằng React/Remotion.",
        en: "Developed the Python pipeline and React/Remotion configuration and preview interface.",
      },
      features: {
        vi: [
          "Thu thập bài viết và bình luận, tạo giọng đọc và lưu dữ liệu vào timeline.json.",
          "Xem trước và dựng video dọc bằng Remotion; thêm nền, meme và hiệu ứng âm thanh.",
        ],
        en: [
          "Collects posts and comments, generates narration, and stores editing data in timeline.json.",
          "Previews and renders vertical video with Remotion, including backgrounds, memes, and sound effects.",
        ],
      },
      challenges: {
        vi: "Đồng bộ dữ liệu, âm thanh và thời lượng cảnh giữa pipeline Python và Remotion.",
        en: "Keeping content, audio, and scene timing in sync between the Python pipeline and Remotion.",
      },
      techStack: ["Python", "React", "TypeScript", "Remotion", "Edge TTS", "FFmpeg"],
      githubUrl: "https://github.com/tcuong24/gene_vid_thread",
      demoUrl: "",
      status: { vi: "Mã nguồn trên GitHub", en: "Source code on GitHub" },
    },
    {
      id: "prac4toeic",
      title: "Prac4TOEIC",
      category: "Fullstack",
      image: "/project-prac4toeic.svg",
      featured: true,
      description: {
        vi: "Nền tảng luyện thi TOEIC với backend Spring Boot, giao diện TypeScript và các dịch vụ xử lý bài thi, tìm kiếm, giọng nói.",
        en: "TOEIC practice platform with a Spring Boot backend, TypeScript UI, and services for exam processing, search, and speech.",
      },
      problem: {
        vi: "Cung cấp môi trường luyện đề TOEIC với dữ liệu bài thi, kết quả và hỗ trợ học tập trong cùng một ứng dụng.",
        en: "Provide TOEIC practice, results, and learning support in one application.",
      },
      role: {
        vi: "Phát triển hệ thống fullstack và tích hợp các dịch vụ dữ liệu, hàng đợi và giọng nói.",
        en: "Developed the fullstack system and integrated data, messaging, and speech services.",
      },
      features: {
        vi: [
          "Backend Java/Spring Boot cùng PostgreSQL và Redis cho dữ liệu và trạng thái bài thi.",
          "Tích hợp Kafka, Elasticsearch và dịch vụ giọng nói trong cấu hình Docker Compose.",
        ],
        en: [
          "Java/Spring Boot backend with PostgreSQL and Redis for exam data and state.",
          "Integrates Kafka, Elasticsearch, and a speech service through Docker Compose.",
        ],
      },
      challenges: {
        vi: "Phối hợp các dịch vụ ứng dụng, cơ sở dữ liệu, cache, hàng đợi và tìm kiếm.",
        en: "Coordinating application, database, cache, messaging, and search services.",
      },
      techStack: ["Java", "Spring Boot", "TypeScript", "PostgreSQL", "Redis", "Kafka", "Elasticsearch", "Docker"],
      githubUrl: "https://github.com/tcuong24/prac4toeic",
      demoUrl: "",
      status: { vi: "Mã nguồn trên GitHub", en: "Source code on GitHub" },
    },
  ] as Project[],

  experiences: [
    {
      company: {
        vi: "ADA Group",
        en: "ADA Group",
      },
      role: {
        vi: "Full-stack Web Developer",
        en: "Full-stack Web Developer",
      },
      period: "06/2026 – Hiện tại",
      type: {
        vi: "Chính thức",
        en: "Full-time",
      },
      responsibilities: {
        vi: [
          "Phát triển và bảo trì các tính năng web full-stack, xây dựng giao diện responsive với React/Next.js và các dịch vụ backend mạnh mẽ với Node.js/RESTful APIs.",
          "Thực hiện unit testing, debugging và tối ưu hóa mã nguồn nhằm nâng cao độ ổn định của hệ thống và giảm độ trễ API.",
          "Phối hợp với đội ngũ Product/QA để làm rõ yêu cầu nghiệp vụ và tham gia review code để đảm bảo chất lượng mã nguồn.",
        ],
        en: [
          "Developed and maintained full-stack web features, building responsive front-end interfaces with React/Next.js and robust backend services with Node.js/RESTful APIs.",
          "Performed unit testing, debugging, and code optimization to enhance system stability and reduce API latency.",
          "Collaborated with Product/QA to clarify requirements and participated in code reviews to ensure code quality.",
        ],
      },
      techStack: ["React", "Next.js", "Node.js", "RESTful APIs", "Unit Testing", "Code Review"],
      achievements: {
        vi: [
          "Tối ưu hiệu năng các dịch vụ backend, giảm thiểu độ trễ phản hồi API và đảm bảo chất lượng code qua quy trình review nghiêm ngặt.",
        ],
        en: [
          "Optimized backend performance, reduced API latency, and maintained high code quality via rigorous peer reviews.",
        ],
      },
    },
    {
      company: {
        vi: "Protean Studios",
        en: "Protean Studios",
      },
      role: {
        vi: "Full-stack Web Developer Intern",
        en: "Full-stack Web Developer Intern",
      },
      period: "11/2025 – 04/2026",
      type: {
        vi: "Thực tập sinh",
        en: "Internship",
      },
      responsibilities: {
        vi: [
          "Xây dựng và bảo trì các tính năng frontend cho nền tảng học trực tuyến Prep4U, bao gồm tích hợp RESTful API và sửa lỗi.",
          "Làm việc theo đặc tả kỹ thuật do Team Lead cung cấp để triển khai tính năng chuẩn xác, báo cáo tiến độ và sự cố rõ ràng trong các buổi standup.",
        ],
        en: [
          "Built and maintained frontend features for Prep4U, an online learning platform, including RESTful API integration and bug fixes.",
          "Worked with technical specs provided by the team lead to implement features accurately, and reported issues clearly during standups.",
        ],
      },
      techStack: ["React", "Next.js", "TypeScript", "RESTful APIs", "Git", "Agile/Scrum"],
      achievements: {
        vi: [
          "Hoàn thành tốt các tính năng frontend trên nền tảng Prep4U và đảm bảo tích hợp API ổn định.",
        ],
        en: [
          "Successfully delivered frontend features on the Prep4U platform with seamless API integration.",
        ],
      },
    },
    {
      company: {
        vi: "Unikgate",
        en: "Unikgate",
      },
      role: {
        vi: "Front-End Web Developer",
        en: "Front-End Web Developer",
      },
      period: "02/2024 – 09/2024",
      type: {
        vi: "Lập trình viên",
        en: "Web Developer",
      },
      responsibilities: {
        vi: [
          "Phát triển các component giao diện người dùng responsive và tích hợp RESTful API cho hệ thống quản lý khách hàng bằng React và JavaScript hiện đại (ES6+).",
        ],
        en: [
          "Developed responsive UI components and integrated RESTful APIs for a customer management system using React and modern JavaScript (ES6+).",
        ],
      },
      techStack: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "RESTful APIs"],
      achievements: {
        vi: [
          "Xây dựng giao diện chuẩn responsive, tương thích đa trình duyệt và tích hợp trơn tru với hệ thống backend.",
        ],
        en: [
          "Engineered responsive, cross-browser UI components integrated seamlessly with backend APIs.",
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
      period: "09/2022 – 06/2026",
      courses: {
        vi: [
          "Tiếng Anh: TOEIC 800LR+ (Tháng 5/2026)",
          "Cấu trúc dữ liệu & Thuật toán",
          "Lập trình Hướng đối tượng (OOP)",
          "Hệ quản trị Cơ sở dữ liệu (SQL)",
          "Phân tích & Thiết kế Hệ thống",
          "Lập trình Web nâng cao & Kiến trúc phần mềm",
        ],
        en: [
          "English: TOEIC 800LR+ (May 2026)",
          "Data Structures & Algorithms",
          "Object-Oriented Programming (OOP)",
          "Database Management Systems (SQL)",
          "System Analysis & Software Design",
          "Advanced Web Engineering & Software Architecture",
        ],
      },
    },
  ] as EducationItem[],

  certificates: [
    {
      title: "TOEIC Listening & Reading 800LR+",
      issuer: "ETS Global / IIG Vietnam",
      issueDate: "05/2026",
      badge: "Foreign Language",
    },
  ] as CertificateItem[],
};
