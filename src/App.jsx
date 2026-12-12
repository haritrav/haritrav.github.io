import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import ExperienceSection from './components/ExperienceSection'
import CredentialsAndAchievements from './components/CredentialsAndAchievements'
import ConnectAndContactSection from './components/ConnectAndContactSection'
import SectionDivider from './components/SectionDivider'
import ResumeModal from './components/ResumeModal'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import { PROFILE } from './data/portfolioData'

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false)

  const handleOpenResume = () => {
    if (PROFILE.resumeUrl) {
      const link = document.createElement('a')
      link.href = PROFILE.resumeUrl
      link.download = 'Haritra_Venkat_Resume.pdf'
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      return
    }
    setResumeOpen(true)
  }

  const handleExploreWork = () => {
    const el = document.getElementById('projects')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-[#09070D] text-slate-100 relative selection:bg-fuchsia-400/25 selection:text-fuchsia-200">
      <Navbar onOpenResume={handleOpenResume} />

      <main>
        <HeroSection
          onExploreWork={handleExploreWork}
          onOpenResume={handleOpenResume}
        />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <SkillsSection />
        <SectionDivider />
        <ProjectsSection />
        <SectionDivider />
        <ExperienceSection />
        <SectionDivider />
        <CredentialsAndAchievements />
        <SectionDivider />
        <ConnectAndContactSection />
      </main>

      <Footer />
      <BackToTop />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  )
}
