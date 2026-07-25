import { Link } from 'react-router-dom'

const links = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Proyek', href: '#proyek' },
  { label: 'Skill', href: '#skill' },
  { label: 'Publikasi', href: '#publikasi' },
  { label: 'Kontak', href: '#kontak' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-lg font-semibold tracking-wide text-ink">
          MEDYA AJI KUSUMA
        </Link>
        <ul className="hidden gap-6 font-mono text-xs uppercase tracking-wider text-steel sm:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition-colors hover:text-spark">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
