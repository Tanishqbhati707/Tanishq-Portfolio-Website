import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ExcelProject, projects } from './content/projects';
import { services } from './content/services';
import { useScrollReveal } from './hooks/useScrollReveal';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ExcelProject | null>(null);

  useScrollReveal(`${projects.length}-${services.length}`);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ContactSection />
      </main>
      <Footer />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default App;
