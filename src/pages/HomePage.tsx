import { useState } from 'react';
import type { ProjectItem, TeamMember } from '@/types';
import { Preloader } from '@/components/animations/Preloader';
import { Navbar } from '@/components/navigation/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { TeamsSection } from '@/components/sections/TeamsSection';
import { DirectorySection } from '@/components/sections/DirectorySection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { HackathonsSection } from '@/components/sections/HackathonsSection';
import { ResearchSection } from '@/components/sections/ResearchSection';
import { RoadmapSection } from '@/components/sections/RoadmapSection';
import { ContactFooterSection } from '@/components/sections/ContactFooterSection';
import { MemberProfileModal } from '@/components/teams/MemberProfileModal';
import { ProjectModal } from '@/components/projects/ProjectModal';

export function HomePage() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  return (
    <div className="min-h-screen bg-[#05070e] text-slate-100">
      <Preloader />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <TeamsSection
          onSelectMember={setSelectedMember}
          onSelectProject={setSelectedProject}
        />
        <DirectorySection onSelectMember={setSelectedMember} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <HackathonsSection />
        <ResearchSection />
        <RoadmapSection />
      </main>

      <ContactFooterSection />

      <MemberProfileModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectMember={setSelectedMember}
      />
    </div>
  );
}
