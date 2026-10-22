import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { MouseEvent } from 'react'
import { AboutPortal } from './AboutPortal'
import { focusAreas } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function AboutSection() {
  const reduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rotateY = useSpring(useTransform(pointerX, [-.5, .5], [-12, 12]), { stiffness: 180, damping: 20 })
  const rotateX = useSpring(useTransform(pointerY, [-.5, .5], [10, -10]), { stiffness: 180, damping: 20 })

  function movePortrait(event: MouseEvent<HTMLDivElement>) {
    if (reduceMotion) return
    const bounds = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - bounds.left) / bounds.width - .5)
    pointerY.set((event.clientY - bounds.top) / bounds.height - .5)
  }

  function resetPortrait() {
    pointerX.set(0)
    pointerY.set(0)
  }

  return <section className="about section-wrap" id="about">
    <AboutPortal />
    <div className="about-deco about-deco--a">&lt;/&gt;</div><div className="about-deco about-deco--b">✳</div>
    <div className="about-layout">
      <motion.div className="about-portrait-scene" onMouseMove={movePortrait} onMouseLeave={resetPortrait} style={{ rotateX: reduceMotion ? 0 : rotateX, rotateY: reduceMotion ? 0 : rotateY, transformPerspective: 1000 }} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}>
        <div className="portrait-halo" />
        <div className="about-portrait-frame"><img src="/images/sarfaraz-portrait.jpg" alt="Portrait of Sarfaraz" loading="lazy" /></div>
        <span className="portrait-tag portrait-tag--top">CSE · JSSSTU</span>
        <span className="portrait-tag portrait-tag--bottom">Mysuru, India</span>
        <span className="portrait-orbit portrait-orbit--one" /><span className="portrait-orbit portrait-orbit--two" />
      </motion.div>
      <div className="about-copy">
        <SectionHeading eyebrow="A little about me" title="About me" />
        <motion.p className="about-lead" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .7 }}>
          I&apos;m a Computer Science and Engineering student at <span>JSSSTU Mysuru</span> with a strong interest in software development, data structures and algorithms, and applied artificial intelligence. I enjoy building end-to-end applications, designing backend systems, working with databases, and experimenting with machine learning and computer vision.
        </motion.p>
        <p className="about-support">Through projects spanning full-stack web development, Indian Sign Language recognition, e-learning, and crowd-risk analysis, I&apos;ve been developing practical engineering skills and learning how to turn technical concepts into useful applications. My goal is to become a strong software engineer who combines problem-solving fundamentals with the ability to build reliable, intelligent products.</p>
      </div>
    </div>
    <div className="focus-grid">{focusAreas.map((item, index) => <motion.article className="focus-card" key={item.number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }}><span className="focus-number">{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></motion.article>)}</div>
  </section>
}
