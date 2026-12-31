import { useEffect, useState } from 'react'
import { House, Layers, Mail, Sun, Moon, FileText, ChevronRight, ArrowUpRight, BriefcaseBusiness } from 'lucide-react'
import { LanguageProvider } from './context/LanguageContext'
import { ThemeProvider } from './context/ThemeContext'
import { useTheme } from './context/useTheme'
import { useLanguage } from './context/useLanguage'
import { PORTFOLIO_DATA as data, type Project } from './data/portfolioData'
import { GithubIcon, LinkedinIcon } from './components/Icons'
import { CvModal } from './components/CvModal'
import { ProjectDetailModal } from './components/ProjectDetailModal'
import { Contact } from './components/Contact'
import './portfolio.css'

const info = data.personalInfo
const projects = ['gene-vid-thread', 'bot-voice', 'prac4toeic', 'cvision']
  .flatMap(id => data.projects.filter(p => p.id === id))
const skills = ['Python', 'FastAPI', 'Selenium', 'TypeScript', 'React', 'Next.js', 'Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'Docker', 'Remotion', 'FFmpeg']

function Portfolio() {
  const { t, language: lang, toggleLanguage } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [cv, setCv] = useState(false)
  const [project, select] = useState<Project | null>(null)
  useEffect(() => {
    if (!cv && !project) return
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setCv(false); select(null) }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', close)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', close)
    }
  }, [cv, project])

  return <>
    <main className="folio" id="home">
      <header className="intro">
        <div>
          <h1>{t('Chào, mình là Cường', "Hi, I'm Cuong")} <span>👋</span></h1>
          <p>{t('Lập trình viên Python tại Hà Nội. Mình xây dựng công cụ nội bộ và tự động hóa quy trình sản xuất video bằng AI.', 'Python developer based in Hanoi. I build internal tools and automate video production with AI.')}</p>
          <button className="pill" onClick={() => setCv(true)}><FileText size={15}/>{t('Xem CV','View résumé')}</button>
        </div>
        <img src="/avatar.png" alt={info.name[lang]} />
      </header>
      <section id="about">
        <h2>{t('Giới thiệu','About')}</h2>
        <p className="muted">{t('Tại ADA Group, mình phát triển và bảo trì công cụ vận hành với Python, FastAPI và PostgreSQL. Ngoài công việc, mình viết phần mềm để biến bài đăng thành video dọc, từ tạo giọng đọc đến đồng bộ phụ đề và xuất MP4.', 'At ADA Group, I build and maintain operations tools with Python, FastAPI and PostgreSQL. Outside work I write software that turns posts into vertical videos, from generating narration to timing subtitles and rendering MP4s.')}</p>
      </section>
      <section id="experience">
        <h2>{t('Kinh nghiệm','Work experience')}</h2>
        {data.experiences.map(job => <details key={job.company.en}>
          <summary>
            <span className="mark" data-org={job.company.en} aria-hidden="true" />
            <span className="grow"><strong>{job.company[lang]} <ChevronRight size={14}/></strong><small>{job.role[lang]}</small></span>
            <time>{job.period.replace('Hiện tại',t('nay','Present'))}</time>
          </summary>
          <ul>{job.responsibilities[lang].map(line => <li key={line}>{line}</li>)}</ul>
        </details>)}
      </section>
      <section id="education">
        <h2>{t('Học vấn','Education')}</h2>
        <div className="school"><span className="mark" data-org="HaUI" aria-hidden="true" /><span className="grow"><strong>{data.education[0].institution[lang]}</strong><small>{data.education[0].degree[lang]} · TOEIC 800+</small></span><time>2022 – 2026</time></div>
      </section>
      <section id="skills">
        <h2>{t('Kỹ năng','Skills')}</h2>
        <div className="tags">{skills.map(s => <span key={s}>{s}</span>)}</div>
      </section>
      <section id="projects">
        <div className="center"><span className="pill">{t('Dự án','Projects')}</span>
          <h2>{t('Dự án nổi bật','Selected projects')}</h2>
        </div>
        <div className="cards">{projects.map(p => <article key={p.id}>
          <button className="cover" onClick={() => select(p)}><img src={p.image} alt={p.title}/></button>
          <div className="copy">
            <h3><button onClick={() => select(p)}>{p.title}</button></h3>
            <p className="muted">{p.description[lang]}</p>
            <div className="tags">{p.techStack.slice(0,5).map(s => <span key={s}>{s}</span>)}</div>
            <div className="actions"><button className="pill" onClick={() => select(p)}>{t('Chi tiết','Details')}<ArrowUpRight size={13}/></button>
            <a className="pill" href={p.githubUrl} target="_blank" rel="noreferrer"><GithubIcon/>GitHub</a></div>
          </div>
        </article>)}</div>
      </section>
      <div className="center"><h2>{t('Liên hệ','Get in touch')}</h2>
        <a className="underline" href={'mailto:'+info.email}>{info.email}</a>
        <details className="message"><summary>{t('Gửi tin nhắn','Send a message')} <ChevronRight size={14}/></summary><Contact onOpenCvModal={() => setCv(true)}/></details>
      </div>
    </main>
    <nav className="dock" aria-label={t('Điều hướng','Navigation')}>
      <a href="#home" title={t('Trang chủ','Home')}><House/></a>
      <a href="#experience" title={t('Kinh nghiệm','Experience')}><BriefcaseBusiness/></a>
      <a href="#projects" title={t('Dự án','Projects')}><Layers/></a>
      <i/>
      <a href={info.github} title="GitHub"><GithubIcon/></a>
      <a href={info.linkedin} title="LinkedIn"><LinkedinIcon/></a>
      <a href={'mailto:'+info.email} title="Email"><Mail/></a>
      <i/>
      <button onClick={toggleLanguage} title={t('English','Tiếng Việt')}>{t('EN','VI')}</button>
      <button onClick={toggleTheme} title={t('Đổi giao diện','Toggle theme')}>{theme==='dark'?<Sun/>:<Moon/>}</button>
    </nav>
    <CvModal isOpen={cv} onClose={() => setCv(false)}/>
    <ProjectDetailModal project={project} onClose={() => select(null)}/>
  </>
}

export default function App() {
  return <ThemeProvider><LanguageProvider><Portfolio/></LanguageProvider></ThemeProvider>
}
