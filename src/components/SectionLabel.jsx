export default function SectionLabel({ number, title, align = 'left' }) {
  return (
    <div className={align === 'center' ? 'mb-8 flex flex-col items-center text-center' : 'mb-8'}>
      <span className="inline-flex items-center gap-2 rounded-full bg-brandSoft px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand">
        <span className="font-display">{number}</span>
        {title}
      </span>
    </div>
  )
}
