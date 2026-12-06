import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {BossXContent} from '../content/bossxContent';

interface NavbarProps {
  nav: BossXContent['nav'];
}

export function Navbar({nav}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    {href: '#education', label: nav.education},
    {href: '#masteraccess', label: nav.masterAccess},
    {href: '#programs', label: nav.programs},
    {href: '#tokenomics', label: nav.tokenomics},
    {href: '#roadmap', label: nav.roadmap},
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-6">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight gold-gradient-text whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <img
            src="/assets/aistudio/logo_bossx_53fdd180.png"
            alt="BossX logo"
            referrerPolicy="no-referrer"
            className="h-8 w-8 rounded-full object-cover ring-1 ring-[#D4AF37]/45 shrink-0"
          />
          <span>BossX</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-1 text-zinc-300 hover:text-[#F6E27F] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#D4AF37]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#education"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#09090B] hover:bg-[#E5C158] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6E27F]"
          >
            {nav.primaryCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/15 p-2.5 text-zinc-200 hover:border-[#D4AF37]/50 hover:text-[#F6E27F] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0D0D10] px-6 py-4">
          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-zinc-200 hover:text-[#F6E27F] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#education"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#09090B] hover:bg-[#E5C158]"
            >
              {nav.primaryCta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
