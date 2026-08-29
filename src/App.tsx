import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { EducationCertificates } from './components/EducationCertificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import { PageTableOfContents } from './components/PageTableOfContents';

function AppContent() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 font-body antialiased selection:bg-blue-600 selection:text-white">
      <Navbar onOpenCvModal={() => setCvModalOpen(true)} />
      <main>
        <Hero onOpenCvModal={() => setCvModalOpen(true)} />
        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_240px] xl:grid-cols-[minmax(0,1fr)_260px]">
          <div className="min-w-0">
            <Projects />
            <Skills />
            <About />
            <Experience />
            <EducationCertificates />
            <Contact onOpenCvModal={() => setCvModalOpen(true)} />
          </div>
          <PageTableOfContents />
        </div>
      </main>
      <Footer />

      {/* Global CV Viewer Modal */}
      <CvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}
