import { technologies } from '../data/portfolio'

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = [...technologies, ...technologies]
  return <div className={`marquee-track${reverse ? ' marquee-track--reverse' : ''}`} aria-hidden="true">
    {items.map((tech, index) => <span className="marquee-item" key={`${tech}-${index}`}>{tech}<i>✳</i></span>)}
  </div>
}

export function TechMarquee() {
  return <section className="tech-marquee" id="stack" aria-label="Technology stack">
    <p className="eyebrow marquee-label">Currently learning & building with</p>
    <Row /><Row reverse />
  </section>
}
