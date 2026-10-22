import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Braces, Database, Orbit } from 'lucide-react'
import { profile } from '../data/portfolio'

export function HeroSection() {
  return <section className="hero section-wrap" id="home">
    <div className="hero-copy">
      <motion.p className="status-label" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .1 }}>{profile.status}</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .2 }}>Hi, I&apos;m<br /><span>Sarfaraz.</span></motion.h1>
      <motion.p className="hero-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}>Building software.<br />Exploring AI. Solving problems.</motion.p>
      <motion.div className="hero-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .65 }}>
        <a className="button button--primary" href="#projects">Explore my work <ArrowDown size={16} /></a>
        <a className="button button--text" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
      </motion.div>
    </div>
    <motion.div className="hero-art" aria-label="Abstract developer-themed illustration" initial={{ opacity: 0, scale: .94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: .35 }}>
      <div className="orbit orbit--one" /><div className="orbit orbit--two" />
      <div className="art-glow" />
      <div className="code-card code-card--main"><div className="code-top"><i /><i /><i /><span>sarfaraz.dev</span></div><div className="code-lines"><p><b>01</b><span className="syntax-purple">const</span> <span className="syntax-blue">ideas</span> = {'{'}</p><p><b>02</b>&nbsp;&nbsp;build: <span className="syntax-green">&quot;useful things&quot;</span>,</p><p><b>03</b>&nbsp;&nbsp;curiosity: <span className="syntax-orange">Infinity</span>,</p><p><b>04</b>&nbsp;&nbsp;focus: [<span className="syntax-green">&quot;software&quot;</span>,</p><p><b>05</b>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="syntax-green">&quot;applied AI&quot;</span>]</p><p><b>06</b>{'}'}</p></div></div>
      <div className="float-icon float-icon--braces"><Braces /></div><div className="float-icon float-icon--db"><Database /></div><div className="float-icon float-icon--orbit"><Orbit /></div>
      <span className="art-caption">Curiosity in / progress out</span>
    </motion.div>
    <a className="scroll-cue" href="#stack"><span>Scroll to explore</span><div><ArrowDown size={15} /></div></a>
    <p className="hero-index">01 / 07</p>
  </section>
}
