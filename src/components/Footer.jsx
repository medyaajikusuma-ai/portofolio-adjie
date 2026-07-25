import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 sm:flex-row">
        <p className="font-display text-base font-extrabold text-ink">
          Medya<span className="text-brand">.</span>
        </p>
        <p className="text-sm text-slate2">
          © {new Date().getFullYear()} {profile.name}. Dibangun dengan React &amp; Tailwind.
        </p>
      </div>
    </footer>
  )
}
