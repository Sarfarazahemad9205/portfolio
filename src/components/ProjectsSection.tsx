import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { projects } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

function ProjectVisual({ index, initials }: { index: number; initials: string }) {
  return <div className={`project-visual project-visual--${index + 1}`} aria-hidden="true">
    <div className="visual-grid" /><div className="visual-orb" /><div className="visual-window"><div className="window-dots"><i /><i /><i /></div><div className="window-mark">{initials}</div><div className="window-bars"><i /><i /><i /></div></div><Sparkles className="visual-spark" />
  </div>
}

export function ProjectsSection() {
  return <section className="projects section-wrap" id="projects">
    <SectionHeading eyebrow="Things I have been making" title="Selected projects" />
    <div className="project-list">{projects.map((project, index) => <motion.article className="project-card" key={project.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .55, delay: index * .08 }}>
      <div className="project-card-top"><span className="project-number">{String(index + 1).padStart(2, '0')}<i> / {String(projects.length).padStart(2, '0')}</i></span><span className="project-status">{project.status}</span></div>
      <div className="project-main"><div className="project-info"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p>
        <ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        {project.technologies.length > 0 && <div className="project-tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>}
        <div className="project-links">
          <a className="project-repository" href={project.repository} target="_blank" rel="noreferrer">Source code <ArrowUpRight size={15} /></a>
          {project.demo && <a className="project-repository" href={project.demo.url} target="_blank" rel="noreferrer">{project.demo.label} <ArrowUpRight size={15} /></a>}
        </div>
      </div><motion.div className="project-art-wrap" whileHover={{ y: -5 }} transition={{ duration: .25 }}><ProjectVisual index={index} initials={project.initials} /></motion.div></div>
    </motion.article>)}</div>
  </section>
}
