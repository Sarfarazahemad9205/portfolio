import { ArrowUpRight, Github, Linkedin, Mail, Phone, Code2 } from 'lucide-react'
import { profile } from '../data/portfolio'
import { SectionHeading } from './SectionHeading'

export function ContactSection() {
  const socials = [
    { label: 'Email', href: profile.email ? `mailto:${profile.email}` : '', icon: <Mail size={17} /> },
    { label: 'Call', href: profile.phone ? `tel:${profile.phone.replace(/\s/g, '')}` : '', icon: <Phone size={17} /> },
    { label: 'GitHub', href: profile.github, icon: <Github size={17} /> },
    { label: 'LeetCode', href: profile.leetcode, icon: <Code2 size={17} /> },
    { label: 'LinkedIn', href: profile.linkedin, icon: <Linkedin size={17} /> },
  ].filter(link => link.href)
  return <section className="contact section-wrap" id="contact">
    <SectionHeading eyebrow="Have a good one in mind?" title="Let's build something." />
    <p className="contact-copy">I&apos;m interested in software engineering opportunities, meaningful technical projects, and connecting with people building useful technology.</p>
    <div className="contact-actions">{socials.length ? socials.map(link => <a className="button button--outline" href={link.href} key={link.label} target={link.href.startsWith('http') ? '_blank' : undefined} rel={link.href.startsWith('http') ? 'noreferrer' : undefined}>{link.icon}{link.label}<ArrowUpRight size={15} /></a>) : <p className="contact-note">Add your email and profile links in <code>src/data/portfolio.ts</code> to show contact buttons here.</p>}
      {profile.resumePath && <a className="button button--primary" href={profile.resumePath} download>Download resume <ArrowUpRight size={15} /></a>}
    </div>
  </section>
}
