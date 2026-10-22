type Props = { eyebrow?: string; title: string; light?: boolean }

export function SectionHeading({ eyebrow, title, light = false }: Props) {
  return <div className={`section-heading${light ? ' section-heading--light' : ''}`}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{title}</h2>
  </div>
}
