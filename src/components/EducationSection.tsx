import { GraduationCap } from 'lucide-react'
import { motion } from 'framer-motion'
import { SectionHeading } from './SectionHeading'

const education = [
  {
    level: 'Bachelor of Engineering',
    institution: 'Computer Science and Engineering',
    school: 'JSS Science and Technology University · Mysuru',
    scoreLabel: 'CGPA',
    score: '8.63',
    scale: '/ 10',
  },
  {
    level: 'Pre-University Course (PUC)',
    institution: 'Sri Guru PU College',
    school: 'Karnataka State Board (PUC)',
    scoreLabel: 'PUC score',
    score: '93.17%',
  },
  {
    level: 'Secondary School',
    institution: 'Sri Charabasaveshwara High School',
    school: 'KSEEB',
    scoreLabel: 'KSEEB score',
    score: '93.92%',
  },
]

export function EducationSection() {
  return <section className="education section-wrap" id="education">
    <SectionHeading eyebrow="The foundation" title="Education" />
    <div className="education-list">{education.map((item, index) => <motion.article className="education-card" key={item.institution} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, delay: index * .08 }}>
      <div className="education-icon"><GraduationCap /></div>
      <div><p className="eyebrow">{item.level}</p><h3>{item.institution}</h3><p className="education-school">{item.school}</p></div>
      <div className="cgpa"><span>{item.scoreLabel}</span><strong>{item.score}{item.scale && <small> {item.scale}</small>}</strong></div>
    </motion.article>)}</div>
  </section>
}
