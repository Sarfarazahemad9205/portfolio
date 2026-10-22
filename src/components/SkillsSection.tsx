import { motion } from 'framer-motion'
import { skillGroups } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function SkillsSection() {
  return <section className="skills section-wrap" id="skills">
    <SectionHeading eyebrow="Tools of the trade" title="Technical arsenal" />
    <div className="skills-list">{skillGroups.map((group, index) => <motion.article className="skill-row" key={group.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ delay: index * .045 }}>
      <h3>{group.title}</h3><div className="skill-chips">{group.skills.map(skill => <span className="skill-chip" key={skill}>{skill}</span>)}</div>
    </motion.article>)}</div>
  </section>
}
