import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const links = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang Saya', href: '#tentang' },
  { label: 'Portofolio', href: '#portofolio' },
  { label: 'Pengalaman', href: '#pengalaman' },
  { label: 'Pendidikan', href: '#pendidikan' },
  { label: 'Kontak', href: '#kontak' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow ${
        scrolled ? 'bg-paper/90 shadow-[0_1px_0_rgba(20,27,46,.06)] backdrop-blur' : 'bg-paper/70 backdrop-blur'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="font-display text-lg font-extrabold tracking-tight text-ink">
          portofolio<span className="text-brand">.medyaajikusuma</span>
        </Link>

        <ul className="hidden items-center gap-8 font-body text-sm font-medium text-slate2 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="group relative py-1 transition-colors hover:text-ink">
                {link.label}
                <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 rounded-full bg-brand transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#kontak"
            className="hidden rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-transform hover:-translate-y-0.5 hover:bg-brandDark sm:inline-block"
          >
            Hubungi Saya
          </a>
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink md:hidden"
          >
            <span className="text-lg">{open ? '\u2715' : '\u2630'}</span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-paper px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-1 font-medium text-slate2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2 hover:bg-mist hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#kontak"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-brand px-4 py-2.5 text-center text-sm font-semibold text-white"
              >
                Hubungi Saya
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
