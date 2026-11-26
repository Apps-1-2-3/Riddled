import Link from 'next/link';

const navItems = [
  { label: 'Chronicle', href: '/' },
  { label: 'Ledger', href: '/ledger' },
  { label: 'Anchor', href: '/anchor' },
];

export function SiteNav({ active }: { active: string }) {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
      <Link href="/" className="group flex items-center gap-3" aria-label="Fathom home">
        <span className="grid h-9 w-9 place-items-center rounded-xl border border-glow-teal/50 bg-glow-teal/10 text-lg text-glow-teal shadow-neon transition group-hover:scale-110">✦</span>
        <span className="text-sm font-black uppercase tracking-[.26em] text-white sm:text-base">Fathom</span>
      </Link>
      <nav className="glass-panel flex items-center rounded-full p-1 text-xs font-semibold sm:text-sm" aria-label="Games">
        {navItems.map((item) => (
          <Link
            className={`rounded-full px-3 py-2 transition sm:px-4 ${active === item.label.toLowerCase() ? 'bg-glow-teal/15 text-glow-teal shadow-neon' : 'text-slate-400 hover:text-white'}`}
            href={item.href}
            key={item.label}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
