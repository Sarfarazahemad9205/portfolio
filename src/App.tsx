import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { EducationSection } from './components/EducationSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { TechMarquee } from './components/TechMarquee'

export default function App() {
  return <><Header /><main><HeroSection /><TechMarquee /><AboutSection /><SkillsSection /><ProjectsSection /><EducationSection /><ContactSection /></main><Footer /></>
}
