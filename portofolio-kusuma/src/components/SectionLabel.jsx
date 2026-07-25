export default function SectionLabel({ number, title }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <span className="font-mono text-xs tracking-widest text-arc">FIG. {number}</span>
      <span className="h-px flex-1 bg-hairline" />
      <span className="font-mono text-xs uppercase tracking-widest text-steel/60">{title}</span>
    </div>
  )
}
