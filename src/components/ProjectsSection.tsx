import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { projects } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

function ProjectVisual({ index, title }: { index: number; title: string }) {
  return <div className={`project-visual project-visual--${index + 1}`} aria-label={`${title} abstract project illustration`}>
    <div className="visual-grid" /><div className="visual-orb" /><div className="visual-window"><div className="window-dots"><i /><i /><i /></div><div className="window-mark">{index === 0 ? 'SB' : index === 1 ? 'CS' : 'CL'}</div><div className="window-bars"><i /><i /><i /></div></div><Sparkles className="visual-spark" />
    <span className="visual-label">Selected work / 0{index + 1}</span>
  </div>
}

export function ProjectsSection() {
  return <section className="projects section-wrap" id="projects">
    <SectionHeading eyebrow="Things I have been making" title="Selected projects" />
    <div className="project-list">{projects.map((project, index) => <motion.article className="project-card" key={project.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .55, delay: index * .08 }}>
      <div className="project-card-top"><span className="project-number">{project.id}<i> / 03</i></span><span className="project-status">{project.status}</span></div>
      <div className="project-main"><div className="project-info"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p>
        <ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <div className="project-tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
        <div className="project-links">{project.repository ? <a className="project-repository" href={project.repository} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={15} /></a> : <span className="coming-soon">Repository link coming soon</span>}</div>
      </div><motion.div className="project-art-wrap" whileHover={{ y: -5 }} transition={{ duration: .25 }}><ProjectVisual index={index} title={project.title} /></motion.div></div>
    </motion.article>)}</div>
  </section>
}
